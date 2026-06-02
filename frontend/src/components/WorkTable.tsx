import type { WorkEntry } from '../types';

interface WorkTableProps {
  entries: WorkEntry[];
  onDelete: (id: string) => void;
  onEdit: (entry: WorkEntry) => void;
}

export function WorkTable({ entries, onDelete, onEdit }: WorkTableProps) {
  // Show empty state if no entries
  if (!entries.length) {
    return <div className="card empty-state">No entries found for this date range.</div>;
  }

  return (
    <div className="card table-card">
      <table>
        <thead>
          <tr>
            <th>Date</th>
            <th>Work type</th>
            <th>Volume</th>
            <th>Unit</th>
            <th>Performer</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {entries.map((entry) => (
            <tr key={entry._id}>
              <td>{new Date(entry.date).toLocaleDateString()}</td>
              <td>{entry.workType}</td>
              <td>{entry.volume}</td>
              <td>{entry.unit}</td>
              <td>{entry.performer}</td>
              <td className="actions-cell">
                {/* Edit button */}
                <button className="button button-small" type="button" onClick={() => onEdit(entry)}>
                  Edit
                </button>
                {/* Delete button */}
                <button className="button button-small button-danger" type="button" onClick={() => entry._id && onDelete(entry._id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
