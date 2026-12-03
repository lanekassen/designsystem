import {
  createPaginatedRowModel,
  createSortedRowModel,
  createTableHook,
  rowPaginationFeature,
  rowSortingFeature,
  sortFn_alphanumeric,
  sortFn_datetime,
  sortFn_text,
  tableFeatures,
} from "@tanstack/react-table";
import preview from "../../../../apps/storybook/.storybook/preview";
import { Table, TableBody, TableCell, TableHead, TableRow, Tag } from "../";
import { formatCurrency, formatDate } from "../utils";
import {
  columnAlignmentPlugin,
  headerComponents,
  rowHeaderPlugin,
  tableComponents,
} from "./";

const meta = preview.meta({
  title: "Utvikling/React/Table",
});

type Payout = {
  id: string;
  month: string;
  date: string;
  amount: number;
  status: "Utbetalt" | "Planlagt";
};

const payouts: Payout[] = [
  {
    id: "1",
    month: "August 2026",
    date: "2026-08-14",
    amount: 28_412,
    status: "Utbetalt",
  },
  {
    id: "2",
    month: "September 2026",
    date: "2026-09-15",
    amount: 14_206,
    status: "Utbetalt",
  },
  {
    id: "3",
    month: "Oktober 2026",
    date: "2026-10-15",
    amount: 14_206,
    status: "Utbetalt",
  },
  {
    id: "4",
    month: "November 2026",
    date: "2026-11-13",
    amount: 14_206,
    status: "Utbetalt",
  },
  {
    id: "5",
    month: "Desember 2026",
    date: "2026-12-15",
    amount: 14_206,
    status: "Planlagt",
  },
  {
    id: "6",
    month: "Januar 2027",
    date: "2027-01-15",
    amount: 28_412,
    status: "Planlagt",
  },
  {
    id: "7",
    month: "Februar 2027",
    date: "2027-02-15",
    amount: 14_206,
    status: "Planlagt",
  },
  {
    id: "8",
    month: "Mars 2027",
    date: "2027-03-15",
    amount: 14_206,
    status: "Planlagt",
  },
  {
    id: "9",
    month: "April 2027",
    date: "2027-04-15",
    amount: 14_206,
    status: "Planlagt",
  },
  {
    id: "10",
    month: "Mai 2027",
    date: "2027-05-14",
    amount: 14_206,
    status: "Planlagt",
  },
  {
    id: "11",
    month: "Juni 2027",
    date: "2027-06-15",
    amount: 14_206,
    status: "Planlagt",
  },
];

const { useAppTable, createAppColumnHelper } = createTableHook({
  features: tableFeatures({
    columnAlignmentPlugin,
    rowHeaderPlugin,
    rowSortingFeature,
    rowPaginationFeature,
    sortedRowModel: createSortedRowModel(),
    paginatedRowModel: createPaginatedRowModel(),
    sortFns: {
      alphanumeric: sortFn_alphanumeric,
      datetime: sortFn_datetime,
      text: sortFn_text,
    },
  }),
  tableComponents,
  headerComponents,
});

const columnHelper = createAppColumnHelper<Payout>();

const columns = columnHelper.columns([
  columnHelper.accessor("month", {
    header: "Måned",
    footer: "Sum",
    rowHeader: true,
  }),
  columnHelper.accessor("date", {
    header: "Utbetalingsdato",
    cell: ({ cell }) => formatDate(cell.getValue()),
  }),
  columnHelper.accessor("status", {
    header: "Status",
    enableSorting: false,
    cell: ({ cell }) => (
      <Tag data-color={cell.getValue() === "Utbetalt" ? "success" : "neutral"}>
        {cell.getValue()}
      </Tag>
    ),
  }),
  columnHelper.accessor("amount", {
    header: "Beløp",
    align: "end",
    cell: ({ cell }) => formatCurrency(cell.getValue()),
    footer: ({ table }) =>
      formatCurrency(
        table
          .getCoreRowModel()
          .rows.reduce((sum, row) => sum + row.original.amount, 0),
      ),
  }),
]);

export const Full = meta.story(() => {
  const table = useAppTable({
    columns,
    data: payouts,
    initialState: { pagination: { pageIndex: 0, pageSize: 5 } },
  });

  return (
    <table.AppTable>
      <div
        style={{
          display: "grid",
          gap: "var(--ds-size-4)",
          justifyItems: "center",
        }}
      >
        <table.Table caption="Mine utbetalinger" />
        <table.Pagination />
      </div>
    </table.AppTable>
  );
});

export const Sorting = meta.story(() => {
  const table = useAppTable({
    columns,
    data: payouts,
    initialState: {
      sorting: [{ id: "amount", desc: true }],
      pagination: { pageIndex: 0, pageSize: Infinity },
    },
  });

  return (
    <table.AppTable>
      <table.Table caption="Utbetalinger sortert på beløp" zebra />
    </table.AppTable>
  );
});

export const ManualComposition = meta.story(() => {
  const table = useAppTable({
    columns,
    data: payouts,
    initialState: { pagination: { pageIndex: 0, pageSize: 3 } },
  });

  return (
    <table.AppTable>
      <div
        style={{
          display: "grid",
          gap: "var(--ds-size-4)",
          justifyItems: "center",
        }}
      >
        <Table>
          <TableHead>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((h) => (
                  <table.AppHeader header={h} key={h.id}>
                    {(header) => <header.SortableHeaderCell />}
                  </table.AppHeader>
                ))}
              </TableRow>
            ))}
          </TableHead>
          <TableBody>
            {table.getRowModel().rows.map((row) => (
              <TableRow key={row.id}>
                {row.getAllCells().map((c) => (
                  <table.AppCell cell={c} key={c.id}>
                    {(cell) => (
                      <TableCell>
                        <cell.FlexRender />
                      </TableCell>
                    )}
                  </table.AppCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <table.Pagination />
      </div>
    </table.AppTable>
  );
});
