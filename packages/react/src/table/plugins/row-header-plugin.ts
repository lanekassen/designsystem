import type {
  CellData,
  Column,
  RowData,
  TableFeature,
  TableFeatures,
} from "@tanstack/react-table";
import type { SupportedFeatures } from "../table-context";

/**
 * Column options added by `rowHeaderPlugin`.
 */
export interface ColumnDef_RowHeader {
  /**
   * Renders the column's body and footer cells as row headers
   * (`<th scope="row">`). Use for columns that identify each row, e.g. a name
   * or date.
   * @default false
   */
  rowHeader?: boolean;
}

declare module "@tanstack/react-table" {
  interface Plugins {
    rowHeaderPlugin: TableFeature;
  }

  interface ColumnDef_FeatureMap<
    in out TFeatures extends TableFeatures,
    in out TData extends RowData,
    TValue extends CellData,
  > {
    rowHeaderPlugin: ColumnDef_RowHeader;
  }
}

/**
 * Plugin that adds the `rowHeader` column option, to render a column's cells
 * as row headers.
 *
 * Register with `tableFeatures` to enable the option on column definitions.
 */
export const rowHeaderPlugin: TableFeature = {};

/**
 * Whether our components should render a column's cells as row headers.
 * `false` when the plugin isn't registered and for group columns.
 */
export function getIsRowHeader<TData extends RowData>(
  column: Column<SupportedFeatures, TData>,
): boolean {
  const hasPlugin = "rowHeaderPlugin" in column.table.options.features;
  const isGroupColumn = column.columns.length > 0;
  if (!hasPlugin || isGroupColumn) {
    return false;
  }

  return column.columnDef.rowHeader ?? false;
}
