import ProductCatalog from "../organisms/ProductCatalog";

function ProductsTemplate(props) {
  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <main className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10">
        <header>
          <h1 className="text-2xl font-semibold">Products</h1>
          <p className="mt-1 text-sm text-slate-500">Search, filter, and browse the catalog.</p>
        </header>
        <ProductCatalog {...props} />
      </main>
    </div>
  );
}

export default ProductsTemplate;
