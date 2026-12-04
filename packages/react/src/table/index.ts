/**
 * Pre-bound components for building tables, to register with
 * [TanStack Table's `createTableHook`](https://tanstack.com/table/latest/docs/framework/react/guide/composable-tables).
 *
 * @see {@link https://tanstack.com/table/latest/docs/framework/react/guide/composable-tables}
 * @module @lanekassen/ds-react/table
 */

export { columnAlignmentPlugin } from "./plugins/column-alignment-plugin";
export { rowHeaderPlugin } from "./plugins/row-header-plugin";
export { headerComponents, tableComponents, tablePlugins } from "./table";
