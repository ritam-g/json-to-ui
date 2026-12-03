import { useState } from 'react';
import { formatScalar } from '../utils/formatters.js';

export default function Chips({ node, onChipClick }) {
  const items = Array.isArray(node?.items) ? node.items : [];
  const [selected, setSelected] = useState(null);

  if (items.length === 0) {
    return null;
  }

  const handleClick = (item) => {
    const text = formatScalar(item);
    setSelected(text);
    if (onChipClick) {
      onChipClick(text);
    }
  };

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap gap-2">
        {items.map((item, idx) => {
          const label = formatScalar(item);
          const isActive = selected === label;
          return (
            <button
              key={idx}
              type="button"
              onClick={() => handleClick(item)}
              className={`cursor-pointer rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                isActive
                  ? 'border-sky-600 bg-sky-600 text-white'
                  : 'border-slate-300 bg-white text-slate-800 hover:border-sky-400 hover:bg-sky-50'
              }`}
            >
              {label}
            </button>
          );
        })}
      </div>
      {selected && (
        <p className="text-sm font-medium text-sky-800">
          You asked: {selected}
        </p>
      )}
    </div>
  );
}
