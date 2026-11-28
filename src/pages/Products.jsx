import { useEffect, useState } from "react";
import { PAGE_SIZE_OPTIONS, PRODUCTS } from "../utils/constant";
import ProductsTemplate from "../templates/ProductsTemplate";
import usePagination from "../hooks/usePagination";

function Products() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [inStockOnly, setInStockOnly] = useState(false);
  const pagination = usePagination(50);
  const [pageProducts, setPageProducts] = useState([]);

  const { page, pageSize, setPage, setPageSize } = pagination;

  const totalPages = Math.max(1, Math.ceil(PRODUCTS.length / 50));

  useEffect(() => {
    function loadPage() {
      console.log("pagination", pagination);
      const start = (pagination.page - 1) * 50;
      setPageProducts(PRODUCTS.slice(start, start + 50));
    }

    loadPage();
  }, [pagination]);

  function changeSearch(value) {
    setSearch(value);
  }

  function changeCategory(value) {
    setCategory(value);
  }

  function changeInStockOnly(value) {
    setInStockOnly(value);
  }

  function changePageSize(value) {
    setPageSize(value);
  }

  return (
    <ProductsTemplate
      products={pageProducts}
      search={search}
      category={category}
      categories={["All", "Fruits", "Vegetables", "Clothing", "Electronics"]}
      inStockOnly={inStockOnly}
      page={page}
      totalPages={totalPages}
      totalCount={PRODUCTS.length}
      rangeStart={pageProducts.length === 0 ? 0 : (page - 1) * 50 + 1}
      rangeEnd={pageProducts.length === 0 ? 0 : (page - 1) * 50 + pageProducts.length}
      onSearchChange={changeSearch}
      onCategoryChange={changeCategory}
      onInStockOnlyChange={changeInStockOnly}
      onPageChange={setPage}
      pageSize={pageSize}
      pageSizeOptions={PAGE_SIZE_OPTIONS}
      onPageSizeChange={changePageSize}
    />
  );
}

export default Products;
