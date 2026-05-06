import {ATTENTION_ITEMS} from '../data.js';
import {Icon} from './Icon.jsx';

export function AttentionPanel() {
  return (
    <aside className="attention">
      <div className="att-head">
        <h4>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 9v4M12 17h.01" />
            <path d="M10.3 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z" />
          </svg>
          Attention needed
        </h4>
        <span className="att-count">{ATTENTION_ITEMS.length} items</span>
      </div>
      <div className="att-list">
        {ATTENTION_ITEMS.map((item, i) => (
          <div className="att-item" key={i}>
            <div className={`att-icon${item.icon ? ' ' + item.icon : ''}`}>
              <Icon d={item.iconPath} size={14} stroke={2.2} className="" />
            </div>
            <div className="att-body">
              <div className="att-title">{item.title}</div>
              <div className="att-meta">
                {item.meta.map((m, j) => (
                  <span key={j}>
                    {j > 0 && <span className="dot-sep" style={{marginRight: 8}} />}
                    <span className={item.metaMono === j ? 'mono' : undefined}>{m}</span>
                  </span>
                ))}
              </div>
              <div className="att-cta">{item.cta}</div>
            </div>
          </div>
        ))}
      </div>
      <div className="att-foot">
        <span>Sorted by urgency</span>
        <a className="link" style={{padding: 0}}>View all 7 →</a>
      </div>
    </aside>
  );
}
