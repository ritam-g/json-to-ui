import { isEmptyValue } from '../utils/formatters.js';

const STATUS_BORDER = {
  success: 'border-l-4 border-l-emerald-500',
  warning: 'border-l-4 border-l-amber-500',
  error: 'border-l-4 border-l-rose-500',
  info: 'border-l-4 border-l-sky-500',
};

export default function Card({ node, renderNode }) {
  const title = typeof node?.title === 'string' ? node.title.trim() : '';
  const content = Array.isArray(node?.content) ? node.content : [];
  const columns = node?.columns === 2 ? 2 : 1;
  const statusKey = typeof node?.status === 'string' ? node.status.toLowerCase() : '';
  const statusClass = STATUS_BORDER[statusKey] || 'border-l-4 border-l-slate-300';

  if (isEmptyValue(title) && content.length === 0) {
    return null;
  }

  return (
    <div
      className={`rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm ${statusClass}`}
    >
      {title && (
        <h3 className="text-base font-semibold leading-snug text-slate-900">
          {title}
        </h3>
      )}
      {content.length > 0 && (
        <div
          className={`${title ? 'mt-3' : ''} ${
            columns === 2
              ? 'grid grid-cols-1 gap-3 sm:grid-cols-2'
              : 'space-y-3'
          }`}
        >
          {content.map((child, idx) => renderNode(child, idx))}
        </div>
      )}
    </div>
  );
}
