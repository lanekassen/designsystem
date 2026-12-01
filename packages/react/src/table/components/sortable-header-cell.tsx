import { Subscribe } from "@tanstack/react-table";
import { TableHeaderCell, type TableHeaderCellProps } from "../../";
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
  const isSortable =
    "rowSortingFeature" in column.table.options.features && column.getCanSort();

  if (!isSortable) {
    return (
      <TableHeaderCell colSpan={header.colSpan} {...props}>
        {header.isPlaceholder ? null : <header.FlexRender />}
      </TableHeaderCell>
    );
  }

  return (
    <Subscribe source={column.table.store} selector={(state) => state.sorting}>
      {() => {
        const sorted = column.getIsSorted();
        return (
          <TableHeaderCell
            colSpan={header.colSpan}
            sort={sorted ? ariaSort[sorted] : "none"}
            onClick={column.getToggleSortingHandler()}
            {...props}
          >
            {header.isPlaceholder ? null : <header.FlexRender />}
          </TableHeaderCell>
        );
      }}
    </Subscribe>
  );
}
