import { isEmptyValue } from '../utils/formatters.js';

const SEVERITY_STYLES = {
  warning: 'border-amber-200 bg-amber-50 text-amber-900',
  error: 'border-rose-200 bg-rose-50 text-rose-900',
  danger: 'border-rose-200 bg-rose-50 text-rose-900',
  success: 'border-emerald-200 bg-emerald-50 text-emerald-900',
  info: 'border-sky-200 bg-sky-50 text-sky-900',
};

export default function AlertBanner({ node }) {
  const message = typeof node?.message === 'string' ? node.message.trim() : '';
  if (isEmptyValue(message)) {
    return null;
  }

  const severity = typeof node?.severity === 'string' ? node.severity.toLowerCase() : 'info';
  const colorClass = SEVERITY_STYLES[severity] || SEVERITY_STYLES.info;

  return (
    <div
      role="status"
      className={`rounded-xl border px-4 py-3 text-sm leading-relaxed ${colorClass}`}
    >
      {message}
    </div>
  );
}
