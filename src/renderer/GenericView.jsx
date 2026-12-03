import {
  formatScalar,
  isEmptyValue,
  isObjectArray,
  isPlainObject,
  toTitleCase,
} from '../utils/formatters.js';

function GenericArray({ items }) {
  if (!Array.isArray(items) || items.length === 0) {
    return <span className="text-slate-500">Not available</span>;
  }

  if (isObjectArray(items)) {
    const keys = [];
    const seen = new Set();
    for (const obj of items) {
      for (const k of Object.keys(obj)) {
        if (!seen.has(k)) {
          seen.add(k);
          keys.push(k);
        }
      }
    }

    return (
      <div className="mt-1.5 overflow-x-auto rounded-lg border border-slate-200 bg-white">
        <table className="w-full border-collapse text-left text-sm">
          <thead className="bg-slate-50 text-xs font-semibold text-slate-700">
            <tr>
              {keys.map((k) => (
                <th key={k} className="border-b border-slate-200 px-3 py-2 whitespace-nowrap">
                  {toTitleCase(k)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {items.map((row, rowIdx) => (
              <tr key={rowIdx} className="align-top">
                {keys.map((k) => {
                  const cell = row[k];
                  return (
                    <td key={k} className="px-3 py-2 text-slate-700">
                      {isPlainObject(cell) || Array.isArray(cell) ? (
                        <GenericValue value={cell} />
                      ) : (
                        formatScalar(cell)
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  return (
    <ul className="mt-1 list-disc space-y-1 pl-5 text-sm leading-relaxed text-slate-700">
      {items.map((item, idx) => (
        <li key={idx}>
          {isPlainObject(item) || Array.isArray(item) ? (
            <GenericValue value={item} />
          ) : (
            formatScalar(item)
          )}
        </li>
      ))}
    </ul>
  );
}

export function GenericValue({ value }) {
  if (isEmptyValue(value)) {
    return <span className="text-slate-500">Not available</span>;
  }

  if (Array.isArray(value)) {
    return <GenericArray items={value} />;
  }

  if (isPlainObject(value)) {
    return <GenericView data={value} nested />;
  }

  return <span>{formatScalar(value)}</span>;
}

export default function GenericView({ data, nested = false }) {
  if (!isPlainObject(data)) {
    return <GenericValue value={data} />;
  }

  const entries = Object.entries(data);
  if (entries.length === 0) {
    return <p className="text-sm text-slate-500">Not available</p>;
  }

  return (
    <div
      className={
        nested
          ? 'mt-1.5 space-y-2 rounded-lg border border-slate-200 bg-slate-50/70 p-3'
          : 'space-y-2.5 rounded-xl border border-slate-200 bg-white p-4 shadow-sm'
      }
    >
      {entries.map(([key, value]) => {
        const label = toTitleCase(key) || key;
        const isComplex =
          (Array.isArray(value) && value.length > 0) ||
          (isPlainObject(value) && Object.keys(value).length > 0);

        if (isComplex) {
          return (
            <div key={key} className="text-sm leading-relaxed">
              <div className="font-semibold text-slate-800">{label}:</div>
              <div className="mt-0.5">
                <GenericValue value={value} />
              </div>
            </div>
          );
        }

        return (
          <div key={key} className="text-sm leading-relaxed text-slate-700">
            <span className="font-semibold text-slate-900">{label}: </span>
            <span>{formatScalar(value)}</span>
          </div>
        );
      })}
    </div>
  );
}
