import {
  type columnVisibilityFeature,
  createTableHook,
  type rowPaginationFeature,
  type rowSortingFeature,
} from "@tanstack/react-table";

/**
 * Features our components support. Consumers may register any subset,
 * so components must check `table.options.features` before using a feature's API.
 */
type SupportedFeatures = {
  columnVisibilityFeature: typeof columnVisibilityFeature;
  rowPaginationFeature: typeof rowPaginationFeature;
  rowSortingFeature: typeof rowSortingFeature;
};

// No contexts are passed, so these hooks read TanStack's shared contexts,
// which are also used by the consumer's `createTableHook` call.
// Hooks from `createTableHook` are typed with `App*` components and `FlexRender`,
// unlike the ones from `createTableHookContexts`.
export const { useTableContext, useHeaderContext } = createTableHook({
  features: {} as SupportedFeatures,
  tableComponents: {},
  cellComponents: {},
  headerComponents: {},
});
