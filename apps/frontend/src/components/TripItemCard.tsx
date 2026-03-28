import type { ITripItem, TripItemType } from '../types';

const typeIcons: Record<TripItemType, string> = {
  flight: '✈️',
  accommodation: '🏨',
  activity: '🎯',
  restaurant: '🍽️',
  note: '📝',
};

const typeLabels: Record<TripItemType, string> = {
  flight: 'Flug',
  accommodation: 'Unterkunft',
  activity: 'Aktivität',
  restaurant: 'Restaurant',
  note: 'Notiz',
};

const detailLabels: Record<string, string> = {
  flightNumber: 'Flugnummer',
  airline: 'Airline',
  departureAirport: 'Abflughafen',
  arrivalAirport: 'Zielflughafen',
  address: 'Adresse',
  checkIn: 'Check-In',
  checkOut: 'Check-Out',
  location: 'Ort',
  duration: 'Dauer',
  cuisine: 'Küche',
  reservation: 'Reservierung',
};

interface TripItemCardProps {
  item: ITripItem;
  onEdit: (item: ITripItem) => void;
  onDelete: (itemId: string) => void;
}

export default function TripItemCard({ item, onEdit, onDelete }: TripItemCardProps) {
  const icon = typeIcons[item.type] || '📌';
  const typeLabel = typeLabels[item.type] || item.type;
  const details = item.details || {};
  const hasDetails = Object.keys(details).some((k) => details[k]);

  return (
    <div className={`item-card item-card--${item.type}`}>
      <div className="item-card-header">
        <div className="item-card-type">
          <span className="item-icon">{icon}</span>
          <span className="item-type-label">{typeLabel}</span>
        </div>
        <span className="item-time">{item.time}</span>
      </div>

      <h4 className="item-title">{item.title}</h4>

      {item.description && <p className="item-desc">{item.description}</p>}

      {hasDetails && (
        <div className="item-details">
          {Object.entries(details).map(
            ([key, value]) =>
              value && (
                <div key={key} className="item-detail-row">
                  <span className="item-detail-label">
                    {detailLabels[key] || key}:
                  </span>
                  <span className="item-detail-value">{String(value)}</span>
                </div>
              ),
          )}
        </div>
      )}

      {item.cost?.amount > 0 && (
        <div className="item-cost">
          {item.cost.amount.toFixed(2)} {item.cost.currency}
        </div>
      )}

      <div className="item-card-actions">
        <button className="btn btn-sm btn-outline" onClick={() => onEdit(item)}>
          Bearbeiten
        </button>
        <button
          className="btn btn-sm btn-danger"
          onClick={() => onDelete(item._id)}
        >
          Löschen
        </button>
      </div>
    </div>
  );
}
