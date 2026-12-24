const Input = ({ label, type = "text", value, onChange }) => {
  return (
    <div className="relative">
      <input
        type={type}
        value={value}
        onChange={(e) => {
          onChange(e.target.value);
        }}
        placeholder=" "
        className="peer w-full rounded-xl border border-slate-200 bg-slate-50 px-4 pt-5 pb-2.5 text-sm text-slate-800 outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
      />

      <label className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-slate-400 transition-all pointer-events-none peer-focus:top-2 peer-focus:translate-y-0 peer-focus:text-xs peer-focus:text-teal-600 peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:translate-y-0 peer-[:not(:placeholder-shown)]:text-xs">
        {label}
      </label>
    </div>
  );
};

export default Input;
