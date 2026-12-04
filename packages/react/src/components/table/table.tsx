import {
  Table as DigdirTable,
  TableCell as DigdirTableCell,
  TableHeaderCell as DigdirTableHeaderCell,
  TableBody,
  type TableBodyProps,
  TableFoot,
  type TableFootProps,
  TableHead,
  type TableHeadProps,
  type TableProps,
  TableRow,
  type TableRowProps,
} from "@digdir/designsystemet-react";

export type {
  TableBodyProps,
  TableFootProps,
  TableHeadProps,
  TableProps,
  TableRowProps,
};
export { TableBody, TableFoot, TableHead, TableRow };

type CellAlignProps = {
  /**
   * Horizontal alignment of the cell content.
   */
  "data-align"?: "start" | "center" | "end";
};

/**
 * @see {@link DigdirTableCell}
 */
export type TableCellProps = React.ComponentPropsWithRef<
  typeof DigdirTableCell
> &
  CellAlignProps;

/**
 * @see {@link DigdirTableHeaderCell}
 */
export type TableHeaderCellProps = React.ComponentPropsWithRef<
  typeof DigdirTableHeaderCell
> &
  CellAlignProps;

/**
 * @see {@link DigdirTableCell}
 */
export function TableCell(props: TableCellProps) {
  return <DigdirTableCell {...props} />;
}

/**
 * @see {@link DigdirTableHeaderCell}
 */
export function TableHeaderCell(props: TableHeaderCellProps) {
  return <DigdirTableHeaderCell {...props} />;
}

function TableRoot(props: React.ComponentPropsWithRef<typeof DigdirTable>) {
  return <DigdirTable {...props} />;
}

/**
 * @see {@link DigdirTable}
 */
export const Table = Object.assign(TableRoot, {
  Head: TableHead,
  Body: TableBody,
  Row: TableRow,
  Cell: TableCell,
  HeaderCell: TableHeaderCell,
  Foot: TableFoot,
});
