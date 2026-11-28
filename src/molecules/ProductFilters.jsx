import SearchInput from "../atoms/SearchInput";
import SelectInput from "../atoms/SelectInput";
import InStockCheckbox from "../atoms/InStockCheckbox";

function ProductFilters({
  search,
  category,
  categories,
  inStockOnly,
  onSearchChange,
  onCategoryChange,
  onInStockOnlyChange,
}) {
  return (
    <form
      className="grid gap-4 md:grid-cols-[1fr_220px_auto] md:items-end"
      onSubmit={(event) => event.preventDefault()}
    >
      <label className="flex flex-col gap-1 text-sm text-slate-600">
        Search
        <SearchInput
          value={search}
          placeholder="Search name, brand, or sub category"
          onChange={onSearchChange}
        />
      </label>
      <label className="flex flex-col gap-1 text-sm text-slate-600">
        Category
        <SelectInput
          value={category}
          options={categories}
          ariaLabel="Filter by category"
          onChange={onCategoryChange}
        />
      </label>
      <InStockCheckbox
        checked={inStockOnly}
        label="In stock only"
        onChange={onInStockOnlyChange}
      />
    </form>
  );
}

export default ProductFilters;
