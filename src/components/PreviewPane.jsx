import DynamicRenderer from '../renderer/DynamicRenderer.jsx';
import GenericView from '../renderer/GenericView.jsx';
import { isPlainObject } from '../utils/formatters.js';

export default function PreviewPane({
  parseResult,
  activeTab,
  onTabChange,
}) {
  const { status, items, error } = parseResult;
  const safeIndex = activeTab < items.length ? activeTab : 0;
  const activeItem = items[safeIndex];

  return (
    <section className="flex flex-col items-center">
      <div className="w-full max-w-[440px] rounded-3xl border border-slate-200/90 bg-slate-50 p-4 shadow-sm sm:p-6">
        {items.length > 1 && (
          <div
            role="tablist"
            aria-label="JSON responses"
            className="mb-4 flex flex-wrap gap-1.5 border-b border-slate-200 pb-3"
          >
            {items.map((_, idx) => {
              const selected = idx === safeIndex;
              return (
                <button
                  key={idx}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => onTabChange(idx)}
                  className={`cursor-pointer rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                    selected
                      ? 'bg-slate-900 text-white'
                      : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  Response {idx + 1}
                </button>
              );
            })}
          </div>
        )}

        {status === 'empty' && (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-6 text-center">
            <p className="text-sm font-medium text-slate-800">
              Preview will appear here
            </p>
            <p className="mt-1 text-xs leading-relaxed text-slate-500">
              Paste a JSON response on the left or click{' '}
              <span className="font-medium text-slate-700">Load example</span> to
              see how it looks.
            </p>
          </div>
        )}

        {status === 'error' && error && (
          <div
            role="alert"
            className="rounded-2xl border border-rose-200 bg-rose-50 p-5 text-sm text-rose-900"
          >
            <p className="font-semibold">Unable to display this JSON</p>
            <p className="mt-1.5 text-xs leading-relaxed text-rose-800">
              {error.message}
            </p>
          </div>
        )}

        {status === 'ok' && activeItem !== undefined && (
          <div className="space-y-5">
            {isPlainObject(activeItem) ? (
              <>
                {typeof activeItem.message === 'string' &&
                  activeItem.message.trim() !== '' && (
                    <p className="text-[15px] leading-relaxed text-slate-800">
                      {activeItem.message}
                    </p>
                  )}

                {Array.isArray(activeItem.ui) && activeItem.ui.length > 0 && (
                  <div className="space-y-5">
                    <DynamicRenderer node={activeItem.ui} />
                  </div>
                )}

                {!('message' in activeItem) && !('ui' in activeItem) && (
                  <GenericView data={activeItem} />
                )}
              </>
            ) : (
              <GenericView data={activeItem} />
            )}
          </div>
        )}
      </div>
    </section>
  );
}
