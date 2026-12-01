import {
  Pagination as DsPagination,
  type PaginationProps as DsPaginationProps,
  PaginationButton,
  PaginationItem,
  PaginationList,
  usePagination,
} from "../../";
import { useTableContext } from "../table-context";

type PaginationProps = Omit<DsPaginationProps, "children"> & {
  /**
   * Maximum number of page buttons, including ellipsis.
   * @default 7
   */
  showPages?: number;
  /** @default "Forrige" */
  previousLabel?: string;
  /** @default "Neste" */
  nextLabel?: string;
  /**
   * Accessible label for each page button.
   * @default (page) => `Side ${page}`
   */
  pageLabel?: (page: number) => string;
};

/**
 * Pagination controls bound to the table's pagination state. Renders nothing
 * when there is only one page.
 *
 * Must be rendered inside `table.AppTable`.
 */
export default function Pagination(props: PaginationProps) {
  const table = useTableContext();
  const hasPagination = "rowPaginationFeature" in table.options.features;
  if (!hasPagination) {
    return null;
  }

  return (
    <table.Subscribe selector={(state) => state.pagination}>
      {(pagination) => (
        <PaginationControls
          {...props}
          totalPages={table.getPageCount()}
          currentPage={pagination.pageIndex + 1}
          setCurrentPage={(page) => table.setPageIndex(page - 1)}
        />
      )}
    </table.Subscribe>
  );
}

function PaginationControls({
  totalPages,
  currentPage,
  setCurrentPage,
  showPages = 7,
  previousLabel = "Forrige",
  nextLabel = "Neste",
  pageLabel = (page) => `Side ${page}`,
  "aria-label": ariaLabel = "Sidenavigering",
  ...rest
}: PaginationProps & {
  totalPages: number;
  currentPage: number;
  setCurrentPage: (page: number) => void;
}) {
  const { pages, prevButtonProps, nextButtonProps } = usePagination({
    currentPage,
    totalPages,
    showPages,
    setCurrentPage,
  });

  if (totalPages <= 1) return null;

  return (
    <DsPagination aria-label={ariaLabel} {...rest}>
      <PaginationList>
        <PaginationItem>
          <PaginationButton {...prevButtonProps}>
            {previousLabel}
          </PaginationButton>
        </PaginationItem>
        {pages.map(({ page, itemKey, buttonProps }) => (
          <PaginationItem key={itemKey}>
            {typeof page === "number" && (
              <PaginationButton aria-label={pageLabel(page)} {...buttonProps}>
                {page}
              </PaginationButton>
            )}
          </PaginationItem>
        ))}
        <PaginationItem>
          <PaginationButton {...nextButtonProps}>{nextLabel}</PaginationButton>
        </PaginationItem>
      </PaginationList>
    </DsPagination>
  );
}
