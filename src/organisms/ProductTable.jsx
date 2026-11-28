import TableHeader from "../atoms/TableHeader";
import ProductRow from "../molecules/ProductRow";

function ProductTable({ products }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200">
      <table className="w-full min-w-[720px] border-collapse text-sm text-slate-700">
        <TableHeader />
        <tbody>
          {products.map((product) => <ProductRow key={product.name} product={product} />)}
        </tbody>
      </table>
    </div>
  );
}

export default ProductTable;
