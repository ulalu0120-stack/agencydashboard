import {PIPELINE} from '../data.js';

export function Pipeline() {
  return (
    <section className="section">
      <div className="section-head">
        <div>
          <h3>Production &amp; QC tracker</h3>
          <div className="sub">36 video slots across all active campaigns</div>
        </div>
        <div className="right">
          <div className="tabs">
            <div className="tab active">All clients</div>
            <div className="tab">Northwind</div>
            <div className="tab">Pelham &amp; Lane</div>
            <div className="tab">Fjord</div>
            <div className="tab">Cedar &amp; Grain</div>
          </div>
          <button className="btn">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 6h18M6 12h12M10 18h4" />
            </svg>
            Filter
          </button>
        </div>
      </div>

      <div className="pipeline-wrap">
        <div className="pipeline">
          {PIPELINE.map((col) => (
            <div className="pipe-col" key={col.name}>
              <div className="pipe-col-head">
                <h5>
                  <span className={`dot${col.dot ? ' ' + col.dot : ''}`} />
                  {col.name}
                </h5>
                <span className="pipe-col-count">{col.count}</span>
              </div>
              {col.cards.map((card, i) => (
                <div className="pipe-card" key={i}>
                  <div className="slot">{card.slot}</div>
                  <div className="creator">
                    <div className="mini-avatar">{card.initials}</div>
                    {card.creator}
                  </div>
                  <div className="ctx">{card.ctx}</div>
                  <div className={`due${card.late ? ' late' : ''}`}>
                    <span>{card.dueLabel}</span>
                    <span className="mono">{card.dueValue}</span>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
