import type { ReactNode } from "react";
import {
  Table as DsTable,
  type TableProps as DsTableProps,
  TableBody,
  TableCell,
  TableFoot,
  TableHead,
  TableHeaderCell,
  TableRow,
} from "../../";
import { getColumnAlign } from "../plugins/column-alignment-plugin";
import { getIsRowHeader } from "../plugins/row-header-plugin";
import { useTableContext } from "../table-context";
import SortableHeaderCell from "./sortable-header-cell";

type TableProps = Omit<DsTableProps, "children"> & {
  /**
   * Visible table caption.
   */
  caption?: ReactNode;
};

/**
 * Renders the complete table (head, body and foot) with the design system's
 * table components. Column headers are sortable when sorting is enabled.
 *
 * Must be rendered inside `table.AppTable`.
 */
export default function Table(props: TableProps) {
  const table = useTableContext();

  // Subscribe to all table state so the table re-renders on any change, even when
  // the consumer passes a narrow selector to `useAppTable` and therefore doesn't re-render.
  return (
    <table.Subscribe selector={(state) => state}>
      {() => <TableContent {...props} />}
    </table.Subscribe>
  );
}

function TableContent({ caption, ...rest }: TableProps) {
  const table = useTableContext();
  const hasVisibility = "columnVisibilityFeature" in table.options.features;
  const leafColumns = hasVisibility
    ? table.getVisibleLeafColumns()
    : table.getAllLeafColumns();
  const hasFooter = leafColumns.some(
    (column) => column.columnDef.footer !== undefined,
  );

  return (
    <DsTable {...rest}>
      {caption && <caption>{caption}</caption>}

      <TableHead>
        {table.getHeaderGroups().map((headerGroup) => (
          <TableRow key={headerGroup.id}>
            {headerGroup.headers.map((header) => (
              <table.AppHeader header={header} key={header.id}>
                {() => <SortableHeaderCell />}
              </table.AppHeader>
            ))}
          </TableRow>
        ))}
      </TableHead>

      <TableBody>
        {table.getRowModel().rows.map((row) => (
          <TableRow key={row.id}>
            {(hasVisibility ? row.getVisibleCells() : row.getAllCells()).map(
              (cell) => (
                <table.AppCell cell={cell} key={cell.id}>
                  {(c) => {
                    const align = getColumnAlign(c.column);
                    if (getIsRowHeader(c.column)) {
                      return (
                        <TableHeaderCell scope="row" data-align={align}>
                          <c.FlexRender />
                        </TableHeaderCell>
                      );
                    }
                    return (
                      <TableCell data-align={align}>
                        <c.FlexRender />
                      </TableCell>
                    );
                  }}
                </table.AppCell>
              ),
            )}
          </TableRow>
        ))}
      </TableBody>

      {hasFooter && (
        <TableFoot>
          {table.getFooterGroups().map((footerGroup) => (
            <TableRow key={footerGroup.id}>
              {footerGroup.headers.map((footer) => (
                <table.AppFooter header={footer} key={footer.id}>
                  {(f) => {
                    const colSpan = f.colSpan > 1 ? f.colSpan : undefined;
                    if (f.isPlaceholder) {
                      return <TableCell colSpan={colSpan} />;
                    }
                    const align = getColumnAlign(f.column);
                    if (getIsRowHeader(f.column)) {
                      return (
                        <TableHeaderCell
                          scope="row"
                          colSpan={colSpan}
                          data-align={align}
                        >
                          <f.FlexRender />
                        </TableHeaderCell>
                      );
                    }
                    return (
                      <TableCell colSpan={colSpan} data-align={align}>
                        <f.FlexRender />
                      </TableCell>
                    );
                  }}
                </table.AppFooter>
              ))}
            </TableRow>
          ))}
        </TableFoot>
      )}
    </DsTable>
  );
}
