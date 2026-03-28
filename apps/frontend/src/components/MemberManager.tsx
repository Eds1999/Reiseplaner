import { useState, type FormEvent } from 'react';
import api from '../api/client';
import type { ITrip } from '../types';

interface MemberManagerProps {
  trip: ITrip;
  onUpdate: (trip: ITrip) => void;
}

export default function MemberManager({ trip, onUpdate }: MemberManagerProps) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleAdd = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const updatedTrip = await api.addMember(trip._id, email);
      setEmail('');
      onUpdate(updatedTrip);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleRemove = async (memberId: string) => {
    if (!window.confirm('Teilnehmer wirklich entfernen?')) return;
    try {
      const updatedTrip = await api.removeMember(trip._id, memberId);
      onUpdate(updatedTrip);
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <div className="member-manager">
      <h3>👥 Teilnehmer</h3>
      {error && <div className="alert alert-error">{error}</div>}

      <ul className="member-list">
        {trip.members?.map((m) => (
          <li key={m._id} className="member-item">
            <div className="member-info">
              <span className="member-name">{m.user?.name || 'Unbekannt'}</span>
              <span className="member-email">{m.user?.email}</span>
              <span className={`member-role member-role--${m.role}`}>
                {m.role === 'owner' ? 'Ersteller' : 'Mitglied'}
              </span>
            </div>
            {m.role !== 'owner' && (
              <button
                className="btn btn-sm btn-danger"
                onClick={() => handleRemove(m.user._id)}
              >
                Entfernen
              </button>
            )}
          </li>
        ))}
      </ul>

      <form onSubmit={handleAdd} className="member-add-form">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="E-Mail des Nutzers"
          required
        />
        <button type="submit" className="btn btn-primary btn-sm" disabled={loading}>
          {loading ? '...' : 'Einladen'}
        </button>
      </form>
    </div>
  );
}
