import {STATS} from '../data.js';

export function OverviewCard() {
  return (
    <section className="overview">
      <div className="overview-lead">
        <h2>Good morning, Maya. <em>3 campaigns</em> need your review today.</h2>
        <p>2 videos are waiting for client approval, and Northwind's relaunch is one day from delivery.</p>
        <div className="actions">
          <button className="btn accent">Review pending items</button>
          <button className="btn">View delayed campaigns</button>
        </div>
      </div>
      <div className="stats">
        {STATS.map((s) => (
          <div className="stat" key={s.label}>
            <div className="stat-label">
              {s.dot && <span className={`dot ${s.dot}`} />}
              {s.label}
            </div>
            <div className="stat-val">
              {s.value}
              {s.unit && <span className="unit">{s.unit}</span>}
            </div>
            <div className={`stat-delta${s.deltaKind ? ' ' + s.deltaKind : ''}`}>{s.delta}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
