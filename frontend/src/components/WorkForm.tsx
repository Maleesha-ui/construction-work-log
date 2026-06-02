import { useEffect, useMemo, useState } from 'react';
import type { FormEvent } from 'react';
import type { Unit, WorkEntry } from '../types';

// Default work types if API fails
const WORK_TYPES = [
  'Partition masonry',
  'Formwork installation',
  'Concrete pouring',
  'Rebar tying',
  'Plastering',
];

// Available unit options
const UNITS: Unit[] = ['m3', 'm2', 't', 'pcs'];

interface WorkFormProps {
  initial?: WorkEntry;
  workTypes?: string[];
  onSave: (entry: WorkEntry) => void;
  onCancel: () => void;
}

// Get today's date in YYYY-MM-DD format
const nowDate = new Date().toISOString().slice(0, 10);

export function WorkForm({ initial, workTypes, onSave, onCancel }: WorkFormProps) {
  // Use provided work types or fallback to defaults
  const availableWorkTypes = workTypes && workTypes.length > 0 ? workTypes : WORK_TYPES;
  
  // Form state - entry data and validation errors
  const [entry, setEntry] = useState<WorkEntry>(
    initial || {
      date: nowDate,
      workType: availableWorkTypes[0],
      volume: 0.1,
      unit: 'm3',
      performer: '',
    }
  );
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Reset form when initial entry changes (for edit mode)
  useEffect(() => {
    if (initial) {
      setEntry(initial);
    } else {
      setEntry({
        date: nowDate,
        workType: availableWorkTypes[0],
        volume: 0.1,
        unit: 'm3',
        performer: '',
      });
    }
  }, [initial, availableWorkTypes]);

  // Form title based on add/edit mode
  const title = initial ? 'Edit work entry' : 'Add new work entry';

  // Validate all form fields
  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (!entry.date) nextErrors.date = 'Date is required';
    if (entry.date > nowDate) nextErrors.date = 'Date cannot be in the future';
    if (!entry.workType || entry.workType.trim().length < 2) nextErrors.workType = 'Work type must be at least 2 characters';
    if (entry.volume <= 0) nextErrors.volume = 'Volume must be greater than 0';
    if (!entry.unit) nextErrors.unit = 'Unit is required';
    if (!entry.performer || entry.performer.trim().length < 3) nextErrors.performer = 'Performer must be at least 3 characters';
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  // Handle input changes
  const handleChange = (field: keyof WorkEntry, value: string) => {
    setEntry((prev) => ({
      ...prev,
      [field]: field === 'volume' ? Number(value) : value,
    }));
  };

  // Handle form submission
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validate()) return;
    onSave(entry);
  };

  // Put current work type first in dropdown for better UX
  const workTypeOptions = useMemo(
    () => [entry.workType, ...availableWorkTypes.filter((type) => type !== entry.workType)],
    [entry.workType, availableWorkTypes]
  );

  return (
    <form className="card form-card" onSubmit={handleSubmit}>
      {/* Form header with title and close button */}
      <div className="form-header">
        <h2>{title}</h2>
        <button type="button" className="button button-secondary" onClick={onCancel}>
          Close
        </button>
      </div>

      {/* Date field */}
      <div className="form-field">
        <label>Date</label>
        <input
          type="date"
          value={entry.date}
          max={nowDate}
          onChange={(event) => handleChange('date', event.target.value)}
        />
        {errors.date && <span className="field-error">{errors.date}</span>}
      </div>

      {/* Work type dropdown */}
      <div className="form-field">
        <label>Work type</label>
        <select value={entry.workType} onChange={(event) => handleChange('workType', event.target.value)}>
          {workTypeOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        {errors.workType && <span className="field-error">{errors.workType}</span>}
      </div>

      {/* Volume and unit in same row */}
      <div className="row-two">
        <div className="form-field">
          <label>Volume</label>
          <input
            type="number"
            value={entry.volume}
            step="0.01"
            min="0"
            onChange={(event) => handleChange('volume', event.target.value)}
          />
          {errors.volume && <span className="field-error">{errors.volume}</span>}
        </div>

        <div className="form-field">
          <label>Unit</label>
          <select value={entry.unit} onChange={(event) => handleChange('unit', event.target.value as Unit)}>
            {UNITS.map((unit) => (
              <option key={unit} value={unit}>
                {unit}
              </option>
            ))}
          </select>
          {errors.unit && <span className="field-error">{errors.unit}</span>}
        </div>
      </div>

      {/* Performer field */}
      <div className="form-field">
        <label>Performer</label>
        <input
          type="text"
          value={entry.performer}
          onChange={(event) => handleChange('performer', event.target.value)}
          placeholder="Ivanov I. I."
        />
        {errors.performer && <span className="field-error">{errors.performer}</span>}
      </div>

      {/* Submit button */}
      <div className="form-actions">
        <button type="submit" className="button button-primary">
          Save entry
        </button>
      </div>
    </form>
  );
}
