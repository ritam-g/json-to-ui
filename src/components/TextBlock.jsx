import { isEmptyValue } from '../utils/formatters.js';

export default function TextBlock({ node }) {
  const title = typeof node?.title === 'string' ? node.title.trim() : '';
  const content = typeof node?.content === 'string' ? node.content.trim() : '';

  if (isEmptyValue(title) && isEmptyValue(content)) {
    return null;
  }

  return (
    <div className="space-y-1.5">
      {title && (
        <h3 className="text-[15px] font-semibold leading-snug text-slate-900">
          {title}
        </h3>
      )}
      {content && (
        <p className="text-sm leading-relaxed text-slate-700 whitespace-pre-line">
          {content}
        </p>
      )}
    </div>
  );
}
