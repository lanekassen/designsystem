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
import { headerComponents, tableComponents } from ".";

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
