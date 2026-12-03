import type {
  CellData,
  Column,
  RowData,
  TableFeature,
  TableFeatures,
} from "@tanstack/react-table";
import type { SupportedFeatures } from "../table-context";

export type ColumnAlign = "start" | "center" | "end";

/**
 * Column options added by `columnAlignmentPlugin`.
 */
export interface ColumnDef_ColumnAlignment {
  /**
   * Horizontal alignment of the column's header, body and footer cells. Use
   * `"end"` for numeric columns, e.g. amounts, and `"center"` for short values
   * such as icons.
   */
  align?: ColumnAlign;
}

declare module "@tanstack/react-table" {
  interface Plugins {
    columnAlignmentPlugin: TableFeature;
  }

  interface ColumnDef_FeatureMap<
    in out TFeatures extends TableFeatures,
    in out TData extends RowData,
    TValue extends CellData,
  > {
    columnAlignmentPlugin: ColumnDef_ColumnAlignment;
  }
}

/**
 * Plugin that adds the `align` column option, to align a column's cells.
 *
 * Register with `tableFeatures` to enable the option on column definitions.
 */
export const columnAlignmentPlugin: TableFeature = {};

/**
 * Alignment of a column's cells for our components, or `undefined` when unset
 * and when the plugin isn't registered. Group columns are not aligned.
 */
export function getColumnAlign<TData extends RowData>(
  column: Column<SupportedFeatures, TData>,
): ColumnAlign | undefined {
  const hasPlugin = "columnAlignmentPlugin" in column.table.options.features;
  const isGroupColumn = column.columns.length > 0;
  if (!hasPlugin || isGroupColumn) {
    return undefined;
  }

  return column.columnDef.align;
}
