export default function JsonInputPane({
  value,
  onChange,
  onLoadExample,
  onClear,
  error,
}) {
  return (
    <section className="flex min-w-0 flex-col rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-base font-semibold text-slate-900">JSON Input</h2>
          <p className="text-xs text-slate-500">
            Paste a JSON response to preview it instantly.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onLoadExample}
            className="cursor-pointer rounded-lg bg-sky-600 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-sky-700"
          >
            Load example
          </button>
          <button
            type="button"
            onClick={onClear}
            disabled={!value}
            className="cursor-pointer rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Clear
          </button>
        </div>
      </div>

      <label htmlFor="json-input" className="sr-only">
        JSON input
      </label>
      <textarea
        id="json-input"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder='Paste JSON here, e.g. { "message": "...", "ui": [...] }'
        spellCheck={false}
        className="mt-3 min-h-[260px] w-full flex-1 resize-y rounded-xl border border-slate-200 bg-slate-50 p-3 font-mono text-xs leading-relaxed text-slate-800 placeholder:text-slate-400 focus:border-sky-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500/20 lg:min-h-[520px]"
      />

      {error && (
        <div
          role="alert"
          className="mt-3 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs leading-relaxed text-rose-900"
        >
          <span className="font-semibold">
            Line {error.line}, Column {error.column}:{' '}
          </span>
          <span>{error.message}</span>
        </div>
      )}
    </section>
  );
}
