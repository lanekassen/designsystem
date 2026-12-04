import Pagination from "./components/pagination";
import SortableHeaderCell from "./components/sortable-header-cell";
import Table from "./components/table";
import { columnAlignmentPlugin } from "./plugins/column-alignment-plugin";
import { rowHeaderPlugin } from "./plugins/row-header-plugin";

/**
 * Table components, available on `table` inside `table.AppTable`.
 *
 * Pass to `createTableHook` as `tableComponents`.
 */
export const tableComponents = { Table, Pagination };

/**
 * Header components, available on `header` inside `table.AppHeader`.
 *
 * Pass to `createTableHook` as `headerComponents`.
 */
export const headerComponents = { SortableHeaderCell };

/**
 * All custom plugins.
 *
 * Spread this object into `tableFeatures` alongside TanStack's features.
 */
export const tablePlugins = { columnAlignmentPlugin, rowHeaderPlugin };
