const Input = ({ label, error, className = "", ...props }) => (
  <label className="block">
    {label ? (
      <span className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-200">
        {label}
      </span>
    ) : null}
    <input
      className={`w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-sky-500 focus:ring-2 focus:ring-sky-200 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:ring-sky-900 ${className}`}
      {...props}
    />
    {error ? <span className="mt-1 block text-xs text-red-500">{error}</span> : null}
  </label>
);

export default Input;
