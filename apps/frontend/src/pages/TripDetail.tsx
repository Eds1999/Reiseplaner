import { useEffect, useState, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/client';
import type {
  ITripDetail,
  ITrip,
  ITripItem,
  ICreateTripItem,
  IUpdateTripItem,
  ICreateTrip,
} from '../types';
import TripForm from '../components/TripForm';
import TripItemForm from '../components/TripItemForm';
import TripItemCard from '../components/TripItemCard';
import BudgetSummary from '../components/BudgetSummary';
import MemberManager from '../components/MemberManager';

export default function TripDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [trip, setTrip] = useState<ITripDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [editingTrip, setEditingTrip] = useState(false);
  const [showItemForm, setShowItemForm] = useState(false);
  const [editingItem, setEditingItem] = useState<ITripItem | null>(null);
  const [activeTab, setActiveTab] = useState<'timeline' | 'budget' | 'members'>('timeline');

  const loadTrip = useCallback(async () => {
    if (!id) return;
    try {
      const data = await api.getTrip(id);
      setTrip(data);
    } catch (err) {
      console.error('Fehler beim Laden der Reise:', err);
      navigate('/');
    } finally {
      setLoading(false);
    }
  }, [id, navigate]);

  useEffect(() => {
    loadTrip();
  }, [loadTrip]);

  const handleUpdateTrip = async (data: ICreateTrip) => {
    if (!id) return;
    await api.updateTrip(id, data);
    setEditingTrip(false);
    await loadTrip();
  };

  const handleDeleteTrip = async () => {
    if (!id) return;
    if (!window.confirm('Reise wirklich löschen? Alle Bausteine werden ebenfalls gelöscht.'))
      return;
    await api.deleteTrip(id);
    navigate('/');
  };

  const handleCreateItem = async (data: ICreateTripItem) => {
    if (!id) return;
    try {
      await api.createTripItem(id, data);
      setShowItemForm(false);
      await loadTrip();
    } catch (err) {
      console.error('Fehler beim Erstellen des Bausteins:', err);
      throw err;
    }
  };

  const handleUpdateItem = async (data: IUpdateTripItem) => {
    if (!id || !editingItem) return;
    try {
      await api.updateTripItem(id, editingItem._id, data);
      setEditingItem(null);
      await loadTrip();
    } catch (err) {
      console.error('Fehler beim Aktualisieren des Bausteins:', err);
      throw err;
    }
  };

  const handleDeleteItem = async (itemId: string) => {
    if (!id) return;
    if (!window.confirm('Baustein wirklich löschen?')) return;
    await api.deleteTripItem(id, itemId);
    await loadTrip();
  };

  const handleMemberUpdate = (updatedTrip: ITrip) => {
    setTrip((prev) => (prev ? { ...prev, members: updatedTrip.members } : prev));
  };

  if (loading || !trip) {
    return (
      <div className="loading-container">
        <div className="spinner" />
        <p>Reise wird geladen...</p>
      </div>
    );
  }

  const formatDate = (dateStr: string) =>
    new Date(dateStr).toLocaleDateString('de-DE', {
      weekday: 'long',
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    });

  return (
    <div className="trip-detail">
      {/* Header */}
      <div className="trip-detail-header">
        <div className="trip-detail-info">
          <button className="btn btn-outline btn-sm" onClick={() => navigate('/')}>
            ← Zurück
          </button>
          <h1>{trip.title}</h1>
          <p className="trip-detail-dates">
            {formatDate(trip.startDate)} – {formatDate(trip.endDate)} · {trip.totalDays} Tage
          </p>
          {trip.description && <p className="trip-detail-desc">{trip.description}</p>}
        </div>
        <div className="trip-detail-actions">
          <button className="btn btn-outline" onClick={() => setEditingTrip(!editingTrip)}>
            {editingTrip ? 'Abbrechen' : 'Bearbeiten'}
          </button>
          <button className="btn btn-danger" onClick={handleDeleteTrip}>
            Löschen
          </button>
        </div>
      </div>

      {editingTrip && (
        <div className="trip-detail-edit-form">
          <TripForm
            onSubmit={handleUpdateTrip}
            initialData={trip as any}
            onCancel={() => setEditingTrip(false)}
          />
        </div>
      )}

      {/* Tabs */}
      <div className="trip-tabs">
        <button
          className={`tab ${activeTab === 'timeline' ? 'tab--active' : ''}`}
          onClick={() => setActiveTab('timeline')}
        >
          📅 Timeline
        </button>
        <button
          className={`tab ${activeTab === 'budget' ? 'tab--active' : ''}`}
          onClick={() => setActiveTab('budget')}
        >
          💰 Budget
        </button>
        <button
          className={`tab ${activeTab === 'members' ? 'tab--active' : ''}`}
          onClick={() => setActiveTab('members')}
        >
          👥 Teilnehmer
        </button>
      </div>

      {/* Timeline Tab */}
      {activeTab === 'timeline' && (
        <div className="timeline-tab">
          <div className="timeline-header">
            <h2>Reise-Timeline</h2>
            <button
              className="btn btn-primary"
              onClick={() => {
                setShowItemForm(!showItemForm);
                setEditingItem(null);
              }}
            >
              {showItemForm ? 'Abbrechen' : '+ Baustein hinzufügen'}
            </button>
          </div>

          {showItemForm && trip.startDate && trip.endDate && (
            <div className="timeline-form-container">
              <TripItemForm
                onSubmit={handleCreateItem}
                onCancel={() => setShowItemForm(false)}
                tripStartDate={trip.startDate.split('T')[0]}
                tripEndDate={trip.endDate.split('T')[0]}
              />
            </div>
          )}

          {editingItem && trip.startDate && trip.endDate && (
            <div className="timeline-form-container">
              <h3>Baustein bearbeiten</h3>
              <TripItemForm
                onSubmit={handleUpdateItem}
                initialData={editingItem}
                onCancel={() => setEditingItem(null)}
                tripStartDate={trip.startDate.split('T')[0]}
                tripEndDate={trip.endDate.split('T')[0]}
              />
            </div>
          )}

          {trip.timeline && trip.timeline.length > 0 ? (
            <div className="timeline">
              {trip.timeline.map((day) => (
                <div key={day.date} className="timeline-day">
                  <div className="timeline-day-header">
                    <h3>
                      {new Date(day.date).toLocaleDateString('de-DE', {
                        weekday: 'long',
                        day: '2-digit',
                        month: 'long',
                      })}
                    </h3>
                    {day.dayCost > 0 && (
                      <span className="timeline-day-cost">
                        {day.dayCost.toFixed(2)} €
                      </span>
                    )}
                  </div>
                  <div className="timeline-day-items">
                    {day.items.map((item) => (
                      <TripItemCard
                        key={item._id}
                        item={item}
                        onEdit={(i) => {
                          setEditingItem(i);
                          setShowItemForm(false);
                        }}
                        onDelete={handleDeleteItem}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <p>📋 Noch keine Bausteine vorhanden.</p>
              <button className="btn btn-primary" onClick={() => setShowItemForm(true)}>
                Ersten Baustein hinzufügen
              </button>
            </div>
          )}
        </div>
      )}

      {/* Budget Tab */}
      {activeTab === 'budget' && (
        <div className="budget-tab">
          <BudgetSummary
            totalCost={trip.totalCost || 0}
            timeline={trip.timeline || []}
          />
        </div>
      )}

      {/* Members Tab */}
      {activeTab === 'members' && (
        <div className="members-tab">
          <MemberManager trip={trip as any} onUpdate={handleMemberUpdate} />
        </div>
      )}
    </div>
  );
}
