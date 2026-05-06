import {CAMPAIGNS} from '../data.js';

export function CampaignsList() {
  return (
    <section>
      <div className="section-head">
        <div>
          <h3>Active campaigns</h3>
          <div className="sub">8 running across 4 clients</div>
        </div>
        <div className="right">
          <div className="tabs">
            <div className="tab active">All <span style={{color: 'var(--ink-3)', fontWeight: 400, marginLeft: 4}}>8</span></div>
            <div className="tab">In production <span style={{color: 'var(--ink-3)', fontWeight: 400, marginLeft: 4}}>5</span></div>
            <div className="tab">QC <span style={{color: 'var(--ink-3)', fontWeight: 400, marginLeft: 4}}>2</span></div>
          </div>
        </div>
      </div>

      <div className="campaigns">
        <div className="camp-head">
          <div>Campaign</div>
          <div>Client</div>
          <div>Stage</div>
          <div>Slots</div>
          <div>Due</div>
          <div></div>
        </div>

        {CAMPAIGNS.map((c) => (
          <div className="camp-row" key={c.name}>
            <div className="camp-name">
              {c.name}
              <small>
                {c.platforms.map((p) => (
                  <span className="platform-tag" key={p}>{p}</span>
                ))}
                {c.type}
              </small>
            </div>
            <div className="camp-client">
              <span className="swatch" style={{background: c.clientColor}} />
              {c.client}
            </div>
            <div className="camp-stage">
              <div className={`stage-bar${c.stage.bar ? ' ' + c.stage.bar : ''}`}>
                <i style={{width: `${c.stage.pct}%`}} />
              </div>
              {c.stage.badge && <span className={`badge ${c.stage.badge.kind}`}>{c.stage.badge.label}</span>}
              {c.stage.pill && <span className="pill" style={{fontSize: 10}}>{c.stage.pill}</span>}
            </div>
            <div className="camp-slots">{c.slots}</div>
            <div className={`camp-due${c.late ? ' late' : ''}`}>
              {c.due}
              <small>{c.dueSub}</small>
            </div>
            <button className="icon-btn">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
