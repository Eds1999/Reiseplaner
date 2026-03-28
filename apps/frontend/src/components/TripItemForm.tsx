import { useState, type FormEvent } from 'react';
import type { ICreateTripItem, ITripItem, TripItemType } from '../types';

interface DetailField {
  key: string;
  label: string;
  placeholder: string;
}

const itemTypes: { value: TripItemType; label: string }[] = [
  { value: 'flight', label: '✈️ Flug' },
  { value: 'accommodation', label: '🏨 Unterkunft' },
  { value: 'activity', label: '🎯 Aktivität' },
  { value: 'restaurant', label: '🍽️ Restaurant' },
  { value: 'note', label: '📝 Notiz' },
];

const detailFields: Record<TripItemType, DetailField[]> = {
  flight: [
    { key: 'flightNumber', label: 'Flugnummer', placeholder: 'z.B. LH1234' },
    { key: 'airline', label: 'Airline', placeholder: 'z.B. Lufthansa' },
    { key: 'departureAirport', label: 'Abflughafen', placeholder: 'z.B. FRA' },
    { key: 'arrivalAirport', label: 'Zielflughafen', placeholder: 'z.B. FCO' },
  ],
  accommodation: [
    { key: 'address', label: 'Adresse', placeholder: 'Adresse der Unterkunft' },
    { key: 'checkIn', label: 'Check-In', placeholder: 'z.B. 15:00' },
    { key: 'checkOut', label: 'Check-Out', placeholder: 'z.B. 11:00' },
  ],
  activity: [
    { key: 'location', label: 'Ort', placeholder: 'Wo findet es statt?' },
    { key: 'duration', label: 'Dauer', placeholder: 'z.B. 2 Stunden' },
  ],
  restaurant: [
    { key: 'address', label: 'Adresse', placeholder: 'Adresse des Restaurants' },
    { key: 'cuisine', label: 'Küche', placeholder: 'z.B. Italienisch' },
    { key: 'reservation', label: 'Reservierung', placeholder: 'z.B. 19:00 Uhr, 4 Pers.' },
  ],
  note: [],
};

interface TripItemFormProps {
  onSubmit: (data: ICreateTripItem) => Promise<void>;
  initialData?: ITripItem;
  onCancel?: () => void;
  tripStartDate?: string;
  tripEndDate?: string;
}

export default function TripItemForm({
  onSubmit,
  initialData,
  onCancel,
  tripStartDate,
}: TripItemFormProps) {
  const [type, setType] = useState<TripItemType>(initialData?.type || 'activity');
  const [title, setTitle] = useState(initialData?.title || '');
  const [date, setDate] = useState(
    initialData?.date ? initialData.date.split('T')[0] : tripStartDate || '',
  );
  const [time, setTime] = useState(initialData?.time || '09:00');
  const [description, setDescription] = useState(initialData?.description || '');
  const [costAmount, setCostAmount] = useState<number>(initialData?.cost?.amount || 0);
  const [details, setDetails] = useState<Record<string, any>>(initialData?.details || {});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleDetailChange = (key: string, value: string) => {
    setDetails((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await onSubmit({
        type,
        title,
        date,
        time,
        description,
        cost: { amount: costAmount || 0, currency: 'EUR' },
        details,
      });
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const currentDetailFields = detailFields[type] || [];

  return (
    <form onSubmit={handleSubmit} className="item-form">
      {error && <div className="alert alert-error">{error}</div>}

      <div className="form-group">
        <label htmlFor="item-type">Typ</label>
        <select
          id="item-type"
          value={type}
          onChange={(e) => {
            setType(e.target.value as TripItemType);
            setDetails({});
          }}
        >
          {itemTypes.map((t) => (
            <option key={t.value} value={t.value}>
              {t.label}
            </option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="item-title">Titel</label>
        <input
          id="item-title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="z.B. Flug nach Rom"
          required
        />
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="item-date">Datum</label>
          <input
            id="item-date"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="item-time">Uhrzeit</label>
          <input
            id="item-time"
            type="time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
          />
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="item-desc">Beschreibung (optional)</label>
        <textarea
          id="item-desc"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Zusätzliche Details..."
          rows={2}
        />
      </div>

      <div className="form-group">
        <label htmlFor="item-cost">Kosten (€)</label>
        <input
          id="item-cost"
          type="number"
          value={costAmount}
          onChange={(e) => setCostAmount(parseFloat(e.target.value) || 0)}
          min="0"
          step="0.01"
          placeholder="0.00"
        />
      </div>

      {currentDetailFields.length > 0 && (
        <div className="detail-fields">
          <h4>Typspezifische Details</h4>
          {currentDetailFields.map((field) => (
            <div className="form-group" key={field.key}>
              <label htmlFor={`detail-${field.key}`}>{field.label}</label>
              <input
                id={`detail-${field.key}`}
                type="text"
                value={details[field.key] || ''}
                onChange={(e) => handleDetailChange(field.key, e.target.value)}
                placeholder={field.placeholder}
              />
            </div>
          ))}
        </div>
      )}

      <div className="form-actions">
        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading
            ? 'Speichern...'
            : initialData
            ? 'Aktualisieren'
            : 'Baustein hinzufügen'}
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
