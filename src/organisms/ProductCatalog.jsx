import ProductFilters from "../molecules/ProductFilters";
import PaginationBar from "../molecules/PaginationBar";
import ProductTable from "./ProductTable";

function ProductCatalog({
  products,
  search,
  category,
  categories,
  inStockOnly,
  page,
  totalPages,
  totalCount,
  rangeStart,
  rangeEnd,
  onSearchChange,
  onCategoryChange,
  onInStockOnlyChange,
  onPageChange,
  pageSize,
  pageSizeOptions,
  onPageSizeChange,
}) {
  const summary =
    totalCount === 0
      ? "0 products"
      : `Showing ${rangeStart}–${rangeEnd} of ${totalCount} products`;

  return (
    <section className="flex flex-col gap-5 rounded-2xl bg-white p-5 shadow-sm">
      <ProductFilters
        search={search}
        category={category}
        categories={categories}
        inStockOnly={inStockOnly}
        onSearchChange={onSearchChange}
        onCategoryChange={onCategoryChange}
        onInStockOnlyChange={onInStockOnlyChange}
      />
      <p className="text-sm text-slate-500">{summary}</p>
      <ProductTable products={products} />
      <PaginationBar
        page={page}
        totalPages={totalPages}
        onPageChange={onPageChange}
        pageSize={pageSize}
        pageSizeOptions={pageSizeOptions}
        onPageSizeChange={onPageSizeChange}
      />
    </section>
  );
}

export default ProductCatalog;
