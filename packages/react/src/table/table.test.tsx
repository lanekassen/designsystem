import {
  createPaginatedRowModel,
  createSortedRowModel,
  createTableHook,
  rowPaginationFeature,
  rowSortingFeature,
  sortFn_text,
  tableFeatures,
} from "@tanstack/react-table";
import { expect, test } from "vitest";
import { render } from "vitest-browser-react";
import "@lanekassen/ds-css";
import "@lanekassen/ds-css/theme";
import {
  columnAlignmentPlugin,
  headerComponents,
  rowHeaderPlugin,
  tableComponents,
} from ".";

type Person = { name: string; salary: number };

const people: Person[] = [
  { name: "Carl", salary: 1200.5 },
  { name: "Anna", salary: 30 },
  { name: "Berit", salary: 450 },
];

const components = { tableComponents, headerComponents };

const withSorting = createTableHook({
  features: tableFeatures({
    rowSortingFeature,
    sortedRowModel: createSortedRowModel(),
    sortFns: { text: sortFn_text },
  }),
  ...components,
});

const withPagination = createTableHook({
  features: tableFeatures({
    rowPaginationFeature,
    paginatedRowModel: createPaginatedRowModel(),
  }),
  ...components,
});

const withoutFeatures = createTableHook({
  features: tableFeatures({}),
  ...components,
});

const withPlugins = createTableHook({
  features: tableFeatures({
    columnAlignmentPlugin,
    rowHeaderPlugin,
    rowSortingFeature,
    sortedRowModel: createSortedRowModel(),
    sortFns: { text: sortFn_text },
  }),
  ...components,
});

const sortingHelper = withSorting.createAppColumnHelper<Person>();
const sortingColumns = sortingHelper.columns([
  sortingHelper.accessor("name", { header: "Navn", footer: "Sum" }),
  sortingHelper.accessor("salary", {
    header: "Lønn",
    footer: () => "1 680,50",
  }),
]);

function SortingTable() {
  // Narrow selector: components must still re-render on sorting changes.
  const table = withSorting.useAppTable(
    { columns: sortingColumns, data: people },
    () => null,
  );
  return (
    <table.AppTable>
      <table.Table caption="Ansatte" />
    </table.AppTable>
  );
}

const firstColumn = (container: HTMLElement) =>
  [...container.querySelectorAll("tbody tr")].map(
    (row) => row.querySelector("td")?.textContent,
  );

test("sorts rows when clicking a sortable header", async () => {
  const screen = await render(<SortingTable />);
  const th = () => screen.container.querySelector("th");

  expect(th()?.getAttribute("aria-sort")).toBe("none");
  expect(firstColumn(screen.container)).toEqual(["Carl", "Anna", "Berit"]);

  await screen.getByRole("button", { name: "Navn" }).click();
  await expect.poll(() => th()?.getAttribute("aria-sort")).toBe("ascending");
  expect(firstColumn(screen.container)).toEqual(["Anna", "Berit", "Carl"]);

  await screen.getByRole("button", { name: "Navn" }).click();
  await expect.poll(() => th()?.getAttribute("aria-sort")).toBe("descending");
  expect(firstColumn(screen.container)).toEqual(["Carl", "Berit", "Anna"]);
});

test("renders caption and footer", async () => {
  const screen = await render(<SortingTable />);

  await expect.element(screen.getByText("Ansatte")).toBeVisible();
  expect(screen.container.querySelector("tfoot")?.textContent).toBe(
    "Sum1 680,50",
  );
});

test("renders ungrouped column headers across all header rows in grouped tables", async () => {
  type Row = { name: string; base: number; bonus: number };
  const helper = withSorting.createAppColumnHelper<Row>();
  const columns = helper.columns([
    helper.accessor("name", { header: "Navn" }),
    helper.group({
      id: "salary",
      header: "Lønn",
      columns: helper.columns([
        helper.accessor("base", { header: "Fast" }),
        helper.accessor("bonus", { header: "Bonus" }),
      ]),
    }),
  ]);

  function Grouped() {
    const table = withSorting.useAppTable({
      columns,
      data: [{ name: "Anna", base: 1, bonus: 2 }],
    });
    return (
      <table.AppTable>
        <table.Table />
      </table.AppTable>
    );
  }

  const screen = await render(<Grouped />);
  const headerRows = [...screen.container.querySelectorAll("thead tr")].map(
    (row) =>
      [...row.querySelectorAll("th")].map((th) => ({
        text: th.textContent,
        colSpan: th.colSpan,
        rowSpan: th.rowSpan,
        sort: th.getAttribute("aria-sort"),
      })),
  );

  expect(headerRows).toEqual([
    [
      { text: "Navn", colSpan: 1, rowSpan: 2, sort: "none" },
      { text: "Lønn", colSpan: 2, rowSpan: 1, sort: null },
    ],
    [
      { text: "Fast", colSpan: 1, rowSpan: 1, sort: "none" },
      { text: "Bonus", colSpan: 1, rowSpan: 1, sort: "none" },
    ],
  ]);
});

test("renders rowHeader columns as row headers", async () => {
  const helper = withPlugins.createAppColumnHelper<Person>();
  const columns = helper.columns([
    helper.accessor("name", { header: "Navn", footer: "Sum", rowHeader: true }),
    helper.accessor("salary", { header: "Lønn", footer: "1 680,50" }),
  ]);

  function WithRowHeader() {
    const table = withPlugins.useAppTable({ columns, data: people });
    return (
      <table.AppTable>
        <table.Table />
      </table.AppTable>
    );
  }

  const screen = await render(<WithRowHeader />);
  const rowHeaders = (section: string) =>
    [...screen.container.querySelectorAll(`${section} th[scope="row"]`)].map(
      (th) => th.textContent,
    );

  expect(rowHeaders("tbody")).toEqual(["Carl", "Anna", "Berit"]);
  expect(rowHeaders("tfoot")).toEqual(["Sum"]);
  expect(screen.container.querySelectorAll("tbody td")).toHaveLength(3);
});

test("aligns columns with the align option", async () => {
  const helper = withPlugins.createAppColumnHelper<Person>();
  const columns = helper.columns([
    helper.accessor("name", { header: "Navn", footer: "Sum" }),
    helper.accessor("name", { id: "start", header: "Start", align: "start" }),
    helper.accessor("salary", {
      header: "Lønn",
      footer: "1 680,50",
      align: "end",
    }),
    helper.accessor("salary", {
      id: "centered",
      header: "Sentrert",
      align: "center",
    }),
  ]);

  function Aligned() {
    const table = withPlugins.useAppTable({ columns, data: people });
    return (
      <div style={{ textAlign: "center" }}>
        <table.AppTable>
          <table.Table />
        </table.AppTable>
      </div>
    );
  }

  const screen = await render(<Aligned />);
  const cells = (selector: string) => [
    ...screen.container.querySelectorAll(selector),
  ];
  const alignments = (selector: string) =>
    cells(selector).map((cell) => cell.getAttribute("data-align"));
  const expected = [null, "start", "end", "center"];

  expect(alignments("thead th")).toEqual(expected);
  expect(alignments("tbody tr:first-child td")).toEqual(expected);
  expect(alignments("tfoot td")).toEqual(expected);
  // Unset columns inherit the surrounding alignment, explicit ones override it.
  expect(
    cells("tbody tr:first-child td").map(
      (cell) => getComputedStyle(cell).textAlign,
    ),
  ).toEqual(["center", "start", "end", "center"]);

  const plain = await render(<SortingTable />);
  expect(plain.container.querySelectorAll("[data-align]")).toHaveLength(0);
});

test("plugin column options require their plugin", () => {
  const alignmentOnly = createTableHook({
    features: tableFeatures({ columnAlignmentPlugin }),
  });
  const helper = alignmentOnly.createAppColumnHelper<Person>();
  helper.accessor("name", {
    align: "end",
    // @ts-expect-error `rowHeader` requires `rowHeaderPlugin`
    rowHeader: true,
  });

  const rowHeaderOnly = createTableHook({
    features: tableFeatures({ rowHeaderPlugin }),
  });
  rowHeaderOnly.createAppColumnHelper<Person>().accessor("name", {
    rowHeader: true,
    // @ts-expect-error `align` requires `columnAlignmentPlugin`
    align: "end",
  });
});

test("renders plain headers without sorting feature", async () => {
  const helper = withoutFeatures.createAppColumnHelper<Person>();
  const columns = helper.columns([helper.accessor("name", { header: "Navn" })]);

  function Plain() {
    const table = withoutFeatures.useAppTable({ columns, data: people });
    return (
      <table.AppTable>
        <table.Table />
        <table.Pagination />
      </table.AppTable>
    );
  }

  const screen = await render(<Plain />);
  const th = screen.container.querySelector("th");
  expect(th?.hasAttribute("aria-sort")).toBe(false);
  expect(th?.textContent).toBe("Navn");
  expect(screen.container.querySelectorAll("button")).toHaveLength(0);
  expect(screen.container.querySelector("nav")).toBeNull();
  expect(screen.container.querySelector("tfoot")).toBeNull();
});

test("paginates rows with pagination controls", async () => {
  const helper = withPagination.createAppColumnHelper<Person>();
  const columns = helper.columns([
    helper.accessor("name", { header: "Navn" }),
    helper.accessor("salary", { header: "Lønn" }),
  ]);

  function Paginated() {
    const table = withPagination.useAppTable(
      {
        columns,
        data: people,
        initialState: { pagination: { pageIndex: 0, pageSize: 2 } },
      },
      () => null,
    );
    return (
      <table.AppTable>
        <table.Table />
        <table.Pagination />
      </table.AppTable>
    );
  }

  const screen = await render(<Paginated />);
  expect(firstColumn(screen.container)).toEqual(["Carl", "Anna"]);
  await expect
    .element(screen.getByRole("navigation", { name: "Sidenavigering" }))
    .toBeVisible();

  await screen.getByRole("button", { name: "Side 2" }).click();
  await expect.poll(() => firstColumn(screen.container)).toEqual(["Berit"]);

  await screen.getByRole("button", { name: "Forrige" }).click();
  await expect
    .poll(() => firstColumn(screen.container))
    .toEqual(["Carl", "Anna"]);
});
