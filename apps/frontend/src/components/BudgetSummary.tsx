import type { ITimelineDay } from '../types';

interface BudgetSummaryProps {
  totalCost: number;
  timeline: ITimelineDay[];
}

export default function BudgetSummary({ totalCost, timeline }: BudgetSummaryProps) {
  return (
    <div className="budget-summary">
      <h3>💰 Budgetübersicht</h3>
      <div className="budget-total">
        <span>Gesamtkosten</span>
        <strong>{totalCost.toFixed(2)} €</strong>
      </div>
      {timeline && timeline.length > 0 && (
        <div className="budget-daily">
          {timeline.map((day) => (
            <div key={day.date} className="budget-day-row">
              <span>
                {new Date(day.date).toLocaleDateString('de-DE', {
                  weekday: 'short',
                  day: '2-digit',
                  month: '2-digit',
                })}
              </span>
              <span>{day.dayCost.toFixed(2)} €</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
