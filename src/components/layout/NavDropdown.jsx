import { useState } from 'react';
import Icon from '../ui/Icon';
import NavItemLink from './NavItemLink';
import { UNIT_NAV, UNIT_COLOR } from '../../config/navigation';

/** Desktop dropdown. Opens on hover and keyboard focus (CSS: .nav-dd:hover / :focus-within),
 *  and the parent link is a real page so touch users are never stuck. */
export default function NavDropdown({ item, onNavigate }) {
  const mega = item.dropdown === 'units';
  // After a link click the pointer is still over the menu and the link keeps focus, so CSS
  // :hover / :focus-within would keep it open. Force-close until the pointer leaves.
  const [closed, setClosed] = useState(false);
  const onClick = (e) => {
    if (e.target.closest('a')) {
      setClosed(true);
      if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
    }
  };
  return (
    <li
      className={`nav-dd${mega ? ' nav-dd-mega' : ''}${closed ? ' is-closed' : ''}`}
      onClick={onClick}
      onMouseLeave={() => setClosed(false)}
      onFocus={() => setClosed(false)}
    >
      <NavItemLink href={item.href} className="nav-dd-trigger" aria-haspopup="true" onClick={onNavigate}>
        <Icon name={item.icon} size={14} color={item.color} />
        {item.shortLabel || item.label}
        <Icon name="chevronDown" size={12} className="nav-dd-caret" />
      </NavItemLink>
      <div className="nav-dd-panel" role="group" aria-label={`${item.label} menu`}>
        {mega ? (
          <>
            <div className="nav-dd-head">
              <NavItemLink href="/learn/roadmap/" onClick={onNavigate} className="nav-dd-all">
                Full Roadmap — {UNIT_NAV.length} units, {UNIT_NAV.reduce((s, u) => s + u.stages.length, 0)} stages
                <Icon name="arrowRight" size={13} />
              </NavItemLink>
              <NavItemLink href="/study/" onClick={onNavigate} className="nav-dd-all">
                Reading Material
                <Icon name="arrowRight" size={13} />
              </NavItemLink>
            </div>
            <div className="nav-dd-grid">
              {UNIT_NAV.map((u) => (
                <div key={u.id} className="nav-dd-unit" style={{ '--uc': UNIT_COLOR[u.color] }}>
                  <NavItemLink href={u.href} className="nav-dd-utitle" onClick={onNavigate}>
                    <span className="nav-dd-num">{u.n}</span> {u.label}
                  </NavItemLink>
                  <ul>
                    {u.stages.map((s) => (
                      <li key={s.href}>
                        <NavItemLink href={s.href} onClick={onNavigate}>
                          <span>{s.num}</span> {s.name}
                        </NavItemLink>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </>
        ) : (
          <ul className="nav-dd-list">
            {item.children.map((c) => (
              <li key={c.label}>
                <NavItemLink href={c.href} onClick={onNavigate}>
                  <Icon name={c.icon} size={16} />
                  <span>
                    <b>{c.label}</b>
                    <small>{c.desc}</small>
                  </span>
                </NavItemLink>
              </li>
            ))}
          </ul>
        )}
      </div>
    </li>
  );
}
