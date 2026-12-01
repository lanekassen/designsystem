import type { ReactNode } from "react";
import {
  Table as DsTable,
  type TableProps as DsTableProps,
  TableBody,
  TableCell,
  TableFoot,
  TableHead,
  TableRow,
} from "../../";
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
                  {(c) => (
                    <TableCell>
                      <c.FlexRender />
                    </TableCell>
                  )}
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
                  {(f) => (
                    <TableCell colSpan={f.colSpan}>
                      {f.isPlaceholder ? null : <f.FlexRender />}
                    </TableCell>
                  )}
                </table.AppFooter>
              ))}
            </TableRow>
          ))}
        </TableFoot>
      )}
    </DsTable>
  );
}
