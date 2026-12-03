import { useState } from 'react';
import GenericView from '../renderer/GenericView.jsx';

export function CollapsiblePanel({ title, data, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className="flex w-full cursor-pointer items-center justify-between px-4 py-3 text-left text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50 rounded-2xl"
      >
        <span>{title}</span>
        <span className="text-xs font-medium text-slate-500">
          {open ? 'Hide' : 'Show'}
        </span>
      </button>
      {open && (
        <div className="border-t border-slate-100 p-3">
          <GenericView data={data} nested />
        </div>
      )}
    </div>
  );
}
