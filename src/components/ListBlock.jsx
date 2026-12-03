import { formatScalar, isEmptyValue, isPlainObject } from '../utils/formatters.js';

export default function ListBlock({ node, renderNode }) {
  const title = typeof node?.title === 'string' ? node.title.trim() : '';
  const items = Array.isArray(node?.items) ? node.items : [];
  const style = typeof node?.style === 'string' ? node.style.toLowerCase() : 'bullet';
  const isNumbered = style === 'numbered' || style === 'ordered' || style === 'decimal';

  if (isEmptyValue(title) && items.length === 0) {
    return null;
  }

  const ListTag = isNumbered ? 'ol' : 'ul';
  const listClass = isNumbered
    ? 'list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-slate-700'
    : 'list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-slate-700';

  return (
    <div className="space-y-1.5">
      {title && (
        <h4 className="text-sm font-semibold text-slate-900">{title}</h4>
      )}
      {items.length > 0 && (
        <ListTag className={listClass}>
          {items.map((item, idx) => (
            <li key={idx}>
              {isPlainObject(item) && typeof item.type === 'string' && renderNode
                ? renderNode(item, idx)
                : formatScalar(item)}
            </li>
          ))}
        </ListTag>
      )}
    </div>
  );
}
