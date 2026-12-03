import ErrorBoundary from '../components/ErrorBoundary.jsx';
import GenericView from './GenericView.jsx';
import { getComponent } from './registry.js';
import { isPlainObject } from '../utils/formatters.js';

/**
 * Recursively renders a UI node (or array of nodes) using the component registry,
 * falling back to GenericView for unknown types or plain objects.
 */
export default function DynamicRenderer({ node, onChipClick }) {
  if (node === null || node === undefined) {
    return null;
  }

  if (Array.isArray(node)) {
    return (
      <>
        {node.map((item, idx) => (
          <DynamicRenderer key={idx} node={item} onChipClick={onChipClick} />
        ))}
      </>
    );
  }

  if (!isPlainObject(node)) {
    return <GenericView data={node} />;
  }

  const RegisteredComponent = typeof node.type === 'string' ? getComponent(node.type) : undefined;

  return (
    <ErrorBoundary>
      {RegisteredComponent ? (
        <RegisteredComponent
          node={node}
          onChipClick={onChipClick}
          renderNode={(child, key) => (
            <DynamicRenderer key={key} node={child} onChipClick={onChipClick} />
          )}
        />
      ) : (
        <GenericView data={node} />
      )}
    </ErrorBoundary>
  );
}
