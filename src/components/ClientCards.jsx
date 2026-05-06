import {CLIENTS, STAGE_LEGEND} from '../data.js';

export function ClientCards() {
  return (
    <section className="section">
      <div className="section-head">
        <div>
          <h3>Client workspace</h3>
          <div className="sub">4 active clients · sorted by last activity</div>
        </div>
        <div className="right">
          <div className="tabs">
            <div className="tab active">Active</div>
            <div className="tab">Onboarding</div>
            <div className="tab">Archived</div>
          </div>
          <a className="link">Manage clients →</a>
        </div>
      </div>

      <div className="clients">
        {CLIENTS.map((c) => (
          <article className="client-card" key={c.name}>
            <div className="client-head">
              <div className="client-mark" style={{background: c.color}}>{c.initials}</div>
              <div>
                <div className="client-name">{c.name}</div>
                <div className="client-meta">{c.meta}</div>
              </div>
              <span className={`pill ${c.pill.kind}`} style={{marginLeft: 'auto'}}>{c.pill.label}</span>
            </div>
            <div className="client-stats">
              {c.stats.map((s, i) => (
                <div className="client-stat" key={i}>
                  <div className="v">{s.v}</div>
                  <div className="l">{s.l}</div>
                </div>
              ))}
            </div>
            <div className="client-stages">
              {c.stages.map((seg, i) => (
                <span key={i} style={{width: `${seg.pct}%`, background: seg.color}} />
              ))}
            </div>
            <div className="client-foot">
              <span className="activity">{c.activity}</span>
              <a className="link" style={{paddingRight: 0}}>Open workspace →</a>
            </div>
          </article>
        ))}
      </div>

      <div className="client-stage-legend" style={{marginTop: 14}}>
        {STAGE_LEGEND.map((l) => (
          <span key={l.label}>
            <i style={{background: l.color}} />
            {l.label}
          </span>
        ))}
      </div>
    </section>
  );
}
