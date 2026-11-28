function InStockCheckbox({ checked, label, onChange }) {
  return (
    <label className="flex items-center gap-2 text-sm text-slate-700">
      <input
        type="checkbox"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
        className="size-4 accent-slate-800"
      />
      {label}
    </label>
  );
}

export default InStockCheckbox;
