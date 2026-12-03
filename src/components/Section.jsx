import { isEmptyValue } from '../utils/formatters.js';

export default function Section({ node, renderNode }) {
  const title = typeof node?.title === 'string' ? node.title.trim() : '';
  const components = Array.isArray(node?.components) ? node.components : [];

  if (isEmptyValue(title) && components.length === 0) {
    return null;
  }

  return (
    <section className="space-y-3">
      {title && (
        <h2 className="text-xl font-semibold tracking-tight text-slate-900">
          {title}
        </h2>
      )}
      {components.length > 0 && (
        <div className="space-y-3">
          {components.map((child, idx) => renderNode(child, idx))}
        </div>
      )}
    </section>
  );
}
