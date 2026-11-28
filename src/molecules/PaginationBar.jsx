import PageButton from "../atoms/PageButton";
import SelectInput from "../atoms/SelectInput";

function PaginationBar({ page, totalPages, onPageChange, pageSize, pageSizeOptions, onPageSizeChange }) {
  return (
    <nav className="flex flex-wrap items-center justify-between gap-3" aria-label="Pagination">
        <p className="text-sm text-slate-500">
          Page {page} of {totalPages}
        </p>
      <div className="flex flex-wrap gap-2">
      <label className="flex items-center gap-2 text-sm text-slate-600">
          Per page
          <div className="w-20">
            <SelectInput
              value={pageSize}
              options={pageSizeOptions}
              ariaLabel="Products per page"
              onChange={onPageSizeChange}
            />
          </div>
        </label>
        <PageButton onClick={() => onPageChange(page - 1)}>
          Previous
        </PageButton>
        <span
          aria-current="page"
          className="min-w-9 rounded-lg border border-slate-900 bg-slate-900 px-3 py-1.5 text-center text-sm text-white"
        >
          {page}
        </span>
        <PageButton onClick={() => onPageChange(page + 1)}>
          Next
        </PageButton>
      </div>
    </nav>
  );
}

export default PaginationBar;
