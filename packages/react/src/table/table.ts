import Pagination from "./components/pagination";
import SortableHeaderCell from "./components/sortable-header-cell";
import Table from "./components/table";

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
