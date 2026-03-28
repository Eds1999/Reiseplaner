import { Link } from 'react-router-dom';
import type { ITrip } from '../types';

interface TripCardProps {
  trip: ITrip;
}

export default function TripCard({ trip }: TripCardProps) {
  const formatDate = (dateStr: string): string => {
    return new Date(dateStr).toLocaleDateString('de-DE', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });
  };

  return (
    <Link to={`/trips/${trip._id}`} className="trip-card">
      <div className="trip-card-header">
        <h3>{trip.title}</h3>
        {(trip.totalCost ?? 0) > 0 && (
          <span className="trip-card-cost">{trip.totalCost!.toFixed(2)} €</span>
        )}
      </div>
      <p className="trip-card-dates">
        {formatDate(trip.startDate)} – {formatDate(trip.endDate)}
      </p>
      {trip.description && (
        <p className="trip-card-desc">{trip.description}</p>
      )}
      <div className="trip-card-footer">
        <span className="trip-card-members">
          👥 {trip.members?.length || 1} Teilnehmer
        </span>
        <span className="trip-card-days">{trip.totalDays} Tage</span>
      </div>
    </Link>
  );
}
