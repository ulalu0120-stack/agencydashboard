import {NAV} from '../data.js';
import {Icon} from './Icon.jsx';

export function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-mark">U</div>
        <div>
          <div className="brand-name">ULAMAX</div>
          <div className="brand-sub">Agency workspace</div>
        </div>
      </div>

      {NAV.map((section) => (
        <div className="nav-section" key={section.label}>
          <div className="nav-label">{section.label}</div>
          {section.items.map((item) => {
            const cls = `nav-item${item.active ? ' active' : ''}${item.flag ? ' flag' : ''}`;
            return (
              <a className={cls} key={item.n}>
                <Icon d={item.icon} />
                {item.n}
                {item.count != null && <span className="count">{item.count}</span>}
              </a>
            );
          })}
        </div>
      ))}

      <div className="sidebar-foot">
        <div className="avatar">MR</div>
        <div className="who">
          Maya Reyes
          <small>Halftone Studio · Owner</small>
        </div>
      </div>
    </aside>
  );
}
