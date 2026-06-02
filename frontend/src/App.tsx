import { useEffect, useState } from 'react';
import { WorkForm } from './components/WorkForm';
import { WorkTable } from './components/WorkTable';
import { FilterBar } from './components/FilterBar';
import type { WorkEntry } from './types';
import { createWorkEntry, deleteWorkEntry, fetchWorkEntries, fetchWorkTypes, updateWorkEntry } from './services/api';

function App() {
  // State for work entries list
  const [entries, setEntries] = useState<WorkEntry[]>([]);
  // State for available work types
  const [workTypes, setWorkTypes] = useState<string[]>([]);
  // Loading state for API calls
  const [loading, setLoading] = useState(false);
  // Toggle for showing/hiding the form
  const [showForm, setShowForm] = useState(false);
  // Entry being edited (null if adding new)
  const [editingEntry, setEditingEntry] = useState<WorkEntry | null>(null);
  // Filter by date range
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  // Sort order: latest or oldest first
  const [sort, setSort] = useState<'latest' | 'oldest'>('latest');
  // Error message state
  const [error, setError] = useState<string | null>(null);

  // Load entries from API with filters
  const loadEntries = async () => {
    setLoading(true);
    setError(null);

    try {
      const data = await fetchWorkEntries({ from: fromDate || undefined, to: toDate || undefined, sort });
      setEntries(data);
    } catch (err) {
      setError('Unable to load work entries.');
    } finally {
      setLoading(false);
    }
  };

  // Reload entries when filters change
  useEffect(() => {
    loadEntries();
  }, [fromDate, toDate, sort]);

  // Load work types on component mount
  useEffect(() => {
    const loadTypes = async () => {
      try {
        const types = await fetchWorkTypes();
        setWorkTypes(types);
      } catch {
        // Fallback to hardcoded types if API fails
        setWorkTypes(['Partition masonry', 'Formwork installation', 'Concrete pouring', 'Rebar tying', 'Plastering']);
      }
    };

    loadTypes();
  }, []);

  // Create new entry
  const handleCreate = async (entry: WorkEntry) => {
    try {
      await createWorkEntry(entry);
      setShowForm(false);
      setEditingEntry(null);
      loadEntries();
    } catch {
      setError('Unable to save entry. Check the data and try again.');
    }
  };

  // Update existing entry
  const handleUpdate = async (entry: WorkEntry) => {
    if (!entry._id) return;
    try {
      // Remove fields that shouldn't be sent in update
      const { _id, createdAt, updatedAt, ...payload } = entry;
      await updateWorkEntry(_id, payload);
      setShowForm(false);
      setEditingEntry(null);
      loadEntries();
    } catch {
      setError('Unable to update entry.');
    }
  };

  // Delete entry with confirmation
  const handleDelete = async (id: string) => {
    if (!confirm('Delete this entry?')) return;
    try {
      await deleteWorkEntry(id);
      loadEntries();
    } catch {
      setError('Unable to delete entry.');
    }
  };

  // Open form in edit mode
  const handleEdit = (entry: WorkEntry) => {
    setEditingEntry(entry);
    setShowForm(true);
  };

  return (
    <div className="page-shell">
      <header className="hero-card">
        <div>
          <p className="eyebrow">Construction Work Log</p>
          <h1>Site work entries</h1>
          <p className="subtitle">
            Track completed work, filter by date, and keep all entries in MongoDB.
          </p>
        </div>
        <button className="button button-primary" type="button" onClick={() => { setShowForm(true); setEditingEntry(null); }}>
          Add entry
        </button>
      </header>

      <section className="content-grid">
        {/* Date filter section */}
        <FilterBar
          fromDate={fromDate}
          toDate={toDate}
          sort={sort}
          onChange={(field, value) => {
            if (field === 'fromDate') setFromDate(value);
            if (field === 'toDate') setToDate(value);
            if (field === 'sort') setSort(value as 'latest' | 'oldest');
          }}
        />

        {/* Add/Edit form - shown when showForm is true */}
        {showForm && (
          <WorkForm
            key={editingEntry?._id ?? 'new'}
            initial={editingEntry ?? undefined}
            workTypes={workTypes}
            onSave={editingEntry ? handleUpdate : handleCreate}
            onCancel={() => {
              setShowForm(false);
              setEditingEntry(null);
            }}
          />
        )}

        {/* Error message display */}
        {error && <div className="card error-card">{error}</div>}

        {/* Work entries table */}
        <div className="list-card">
          <div className="table-header">
            <h2>Work entries</h2>
            <span>{loading ? 'Refreshing…' : `${entries.length} entries`}</span>
          </div>
          <div className="status-bar">
            <span>Filtered by date range</span>
            <span className="status-pill">{sort === 'latest' ? 'Latest first' : 'Oldest first'}</span>
          </div>
          <WorkTable entries={entries} onDelete={handleDelete} onEdit={handleEdit} />
        </div>
      </section>
    </div>
  );
}

export default App;
