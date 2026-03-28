import { useEffect, useState } from 'react';
import api from '../api/client';
import type { ITrip, ICreateTrip } from '../types';
import TripCard from '../components/TripCard';
import TripForm from '../components/TripForm';

export default function Dashboard() {
  const [trips, setTrips] = useState<ITrip[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);

  const loadTrips = async () => {
    try {
      const data = await api.getTrips();
      setTrips(data);
    } catch (err) {
      console.error('Fehler beim Laden der Reisen:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTrips();
  }, []);

  const handleCreate = async (data: ICreateTrip) => {
    await api.createTrip(data);
    setShowForm(false);
    await loadTrips();
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner" />
        <p>Reisen werden geladen...</p>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Meine Reisen</h1>
        <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
          {showForm ? 'Abbrechen' : '+ Neue Reise'}
        </button>
      </div>

      {showForm && (
        <div className="dashboard-form-container">
          <TripForm onSubmit={handleCreate} onCancel={() => setShowForm(false)} />
        </div>
      )}

      {trips.length === 0 ? (
        <div className="empty-state">
          <p>🌍 Du hast noch keine Reisen geplant.</p>
          <button className="btn btn-primary" onClick={() => setShowForm(true)}>
            Erste Reise erstellen
          </button>
        </div>
      ) : (
        <div className="trip-grid">
          {trips.map((trip) => (
            <TripCard key={trip._id} trip={trip} />
          ))}
        </div>
      )}
    </div>
  );
}
