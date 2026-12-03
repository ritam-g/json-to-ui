import { formatScalar } from '../utils/formatters.js';

export default function DataTable({ node }) {
  const headers = Array.isArray(node?.headers) ? node.headers : [];
  const rows = Array.isArray(node?.rows) ? node.rows : [];

  if (headers.length === 0 && rows.length === 0) {
    return null;
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
      <table className="w-full border-collapse text-left text-sm">
        {headers.length > 0 && (
          <thead className="bg-slate-50 text-xs font-semibold text-slate-700">
            <tr>
              {headers.map((header, idx) => (
                <th
                  key={idx}
                  className="border-b border-slate-200 px-3.5 py-2.5 whitespace-nowrap"
                >
                  {formatScalar(header)}
                </th>
              ))}
            </tr>
          </thead>
        )}
        <tbody className="divide-y divide-slate-100">
          {rows.map((row, rowIdx) => {
            const cells = Array.isArray(row) ? row : [row];
            return (
              <tr key={rowIdx} className="align-top">
                {cells.map((cell, cellIdx) => (
                  <td
                    key={cellIdx}
                    className="px-3.5 py-2.5 text-slate-700 whitespace-nowrap"
                  >
                    {formatScalar(cell)}
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
