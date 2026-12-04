import { Subscribe } from "@tanstack/react-table";
import { TableHeaderCell, type TableHeaderCellProps } from "../../";
import { getColumnAlign } from "../plugins/column-alignment-plugin";
import { useHeaderContext } from "../table-context";

type SortableHeaderCellProps = Omit<TableHeaderCellProps, "sort">;

const ariaSort = { asc: "ascending", desc: "descending" } as const;

/**
 * Header cell that renders the column header, with a sort button when the
 * column can be sorted.
 *
 * Must be rendered inside `table.AppHeader`.
 */
export default function SortableHeaderCell(props: SortableHeaderCellProps) {
  const header = useHeaderContext();
  const { column } = header;

  // A rowSpan of 0 means the cell is covered by a placeholder spanning down
  // from a row above, which renders this column's header instead.
  if (header.rowSpan === 0) {
    return null;
  }

  // Placeholders only fill out header rows for columns in other groups. A
  // placeholder spanning multiple rows is the column's real header.
  const isEmpty = header.isPlaceholder && header.rowSpan <= 1;
  const isSortable =
    !isEmpty &&
    "rowSortingFeature" in column.table.options.features &&
    column.getCanSort();
  const cellProps = {
    colSpan: header.colSpan > 1 ? header.colSpan : undefined,
    rowSpan: header.rowSpan > 1 ? header.rowSpan : undefined,
    "data-align": getColumnAlign(column),
  };

  if (!isSortable) {
    return (
      <TableHeaderCell {...cellProps} {...props}>
        {isEmpty ? null : <header.FlexRender />}
      </TableHeaderCell>
    );
  }

  return (
    <Subscribe source={column.table.store} selector={(state) => state.sorting}>
      {() => {
        const sorted = column.getIsSorted();
        return (
          <TableHeaderCell
            {...cellProps}
            sort={sorted ? ariaSort[sorted] : "none"}
            onClick={column.getToggleSortingHandler()}
            {...props}
          >
            <header.FlexRender />
          </TableHeaderCell>
        );
      }}
    </Subscribe>
  );
}
