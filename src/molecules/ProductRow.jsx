function ProductRow({ product }) {
  return (
    <tr className="even:bg-slate-50">
      {Object.entries(product).map(([key, value]) => (
        <td
          key={key}
          className={`px-4 py-3`}
        >
          {value}
        </td>
      ))}
    </tr>
  );
}

export default ProductRow;
