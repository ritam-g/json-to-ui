const registry = new Map();

/**
 * Registers a React component for a given JSON component `type`.
 * @param {string} type
 * @param {import('react').ComponentType<any>} component
 */
export function registerComponent(type, component) {
  if (typeof type === 'string' && type.trim() !== '' && component) {
    registry.set(type, component);
  }
}

/**
 * Looks up a registered React component by `type`.
 * @param {string} type
 * @returns {import('react').ComponentType<any> | undefined}
 */
export function getComponent(type) {
  if (typeof type !== 'string') return undefined;
  return registry.get(type);
}

/**
 * Returns all registered component type names.
 * @returns {string[]}
 */
export function getRegisteredTypes() {
  return Array.from(registry.keys());
}
