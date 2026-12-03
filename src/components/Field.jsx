import { formatScalar, isEmptyValue } from '../utils/formatters.js';

export default function Field({ node }) {
  const label = typeof node?.label === 'string' ? node.label.trim() : '';
  const hasValue = node && Object.prototype.hasOwnProperty.call(node, 'value');

  if (isEmptyValue(label) && !hasValue) {
    return null;
  }

  const displayValue = formatScalar(node?.value);

  return (
    <p className="text-sm leading-relaxed text-slate-700 break-words">
      {label && <span className="font-semibold text-slate-900">{label}: </span>}
      <span>{displayValue}</span>
    </p>
  );
}
