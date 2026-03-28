import { useState, type FormEvent } from 'react';
import type { ICreateTrip, ITrip } from '../types';

interface TripFormProps {
  onSubmit: (data: ICreateTrip) => Promise<void>;
  initialData?: ITrip;
  onCancel?: () => void;
}

export default function TripForm({ onSubmit, initialData, onCancel }: TripFormProps) {
  const [title, setTitle] = useState(initialData?.title || '');
  const [description, setDescription] = useState(initialData?.description || '');
  const [startDate, setStartDate] = useState(
    initialData?.startDate ? initialData.startDate.split('T')[0] : '',
  );
  const [endDate, setEndDate] = useState(
    initialData?.endDate ? initialData.endDate.split('T')[0] : '',
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await onSubmit({ title, description, startDate, endDate });
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="trip-form">
      {error && <div className="alert alert-error">{error}</div>}
      <div className="form-group">
        <label htmlFor="trip-title">Titel</label>
        <input
          id="trip-title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="z.B. Sommerurlaub Italien"
          required
        />
      </div>
      <div className="form-group">
        <label htmlFor="trip-desc">Beschreibung (optional)</label>
        <textarea
          id="trip-desc"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Beschreibe deine Reise..."
          rows={3}
        />
      </div>
      <div className="form-row">
        <div className="form-group">
          <label htmlFor="trip-start">Startdatum</label>
          <input
            id="trip-start"
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="trip-end">Enddatum</label>
          <input
            id="trip-end"
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            min={startDate}
            required
          />
        </div>
      </div>
      <div className="form-actions">
        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? 'Speichern...' : initialData ? 'Aktualisieren' : 'Reise erstellen'}
        </button>
        {onCancel && (
          <button type="button" className="btn btn-outline" onClick={onCancel}>
            Abbrechen
          </button>
        )}
      </div>
    </form>
  );
}
