// Read-only guide: which role can do what. Mirrors the server checks in
// netlify/functions/*.js and firestore.rules — update this table when those change.
import { useState } from 'react';
import Icon from '../../components/ui/Icon';
import { useAuth } from '../../context/AuthContext';
import '../../styles/roles.css';

const ROLES = ['user', 'editor', 'admin', 'owner'];
const ABOUT = {
  user: 'Every new signup. No admin panel.',
  editor: 'Writes and edits content. Cannot publish.',
  admin: 'Runs the site: publishes, deploys, approves and gives Orbit access.',
  owner: 'Everything, including users, roles, ebooks and backup.',
};

// [what, lowest role that can do it]
const GROUPS = [
  ['Learning (public site and dashboard)', [
    ['Read free courses and topics, use tools', 'user'],
    ['Own dashboard: bookmarks, notes, profile', 'user'],
    ['Orbit features (cloud sync, certificates) without paying', 'admin'],
  ]],
  ['Content', [
    ['Open the admin panel (Overview)', 'editor'],
    ['Content Tree: create, edit, rename, move, reorder, duplicate, archive, restore', 'editor'],
    ['Content Tree: publish, unpublish, delete', 'admin'],
    ['Blog: create, edit and DELETE posts', 'editor'],
    ['Blog: publish, unpublish', 'admin'],
    ['Image Links: save, search, check, delete', 'editor'],
    ['Publish Queue: see pending changes', 'editor'],
    ['Publish Queue: deploy the site, clear the queue', 'admin'],
    ['Ebooks: add, price, publish, delete', 'owner'],
  ]],
  ['People', [
    ['Community projects: see submissions', 'editor'],
    ['Community projects: approve or reject', 'admin'],
    ['Inbox: read messages and reports, mark read', 'editor'],
    ['Inbox: delete messages', 'admin'],
    ['Read user profile records (name, email) in the database', 'editor'],
    ['Users page: list users, change role, disable or enable', 'owner'],
  ]],
  ['System', [
    ['Site settings: view', 'editor'],
    ['Site settings page: change settings', 'admin'],
    ['Analytics, Usage & limits, this guide', 'admin'],
    ['Orbit access: give or remove free access', 'admin'],
    ['Export / backup of site data', 'owner'],
  ]],
];

const ICON = { user: 'users', editor: 'pencil', admin: 'wrench', owner: 'trophy' };
const can = (role, min) => ROLES.indexOf(role) >= ROLES.indexOf(min);
const ALL = GROUPS.flatMap(([, rows]) => rows);

function RolesGuidePage() {
  const { role: mine } = useAuth();
  const [picked, setPicked] = useState(null);
  const [view, setView] = useState('role'); // 'role' | 'compare'
  const [query, setQuery] = useState('');
  const role = picked || (ROLES.includes(mine) ? mine : 'editor');
  const q = query.trim().toLowerCase();
  const groups = GROUPS.map(([title, rows]) => [title, rows.filter(([what]) => `${title} ${what}`.toLowerCase().includes(q))]).filter(([, rows]) => rows.length);
  const mark = (ok) => (
    <span className={`rl-mark ${ok ? 'yes' : 'no'}`}>
      <Icon name={ok ? 'check' : 'x'} size={13} />
      <span className="rl-sr">{ok ? 'Yes' : 'No'}</span>
    </span>
  );

  return (
    <div className="rl">
      <div className="admin-topbar">
        <div>
          <h1 className="admin-h1">Roles guide</h1>
          <p className="rl-sub">Kaun sa role kya kar sakta hai. Har bada role apne se chhote roles ke saare kaam bhi kar sakta hai.</p>
        </div>
      </div>

      <div className="rl-cards" role="group" aria-label="Choose a role">
        {ROLES.map((r) => (
          <button key={r} type="button" className="rl-card" aria-pressed={view === 'role' && role === r} onClick={() => { setPicked(r); setView('role'); }}>
            <span className="rl-ico"><Icon name={ICON[r]} size={18} /></span>
            <span className="rl-name">{r}{mine === r && <em>Aap</em>}</span>
            <span className="rl-about">{ABOUT[r]}</span>
            <span className="rl-count">{ALL.filter(([, min]) => can(r, min)).length} / {ALL.length} permissions</span>
          </button>
        ))}
      </div>

      <div className="rl-tools">
        <input type="search" className="admin-input" placeholder="Search: publish, delete, users…" aria-label="Search permissions" value={query} onChange={(e) => setQuery(e.target.value)} />
        <div className="rl-switch" role="group" aria-label="View">
          <button type="button" aria-pressed={view === 'role'} onClick={() => setView('role')}>Ek role</button>
          <button type="button" aria-pressed={view === 'compare'} onClick={() => setView('compare')}>Sab compare</button>
        </div>
      </div>

      {!groups.length && <p className="rl-sub" role="status">Koi permission nahi mili. Dusra word try karo.</p>}

      <div className="rl-groups">
        {groups.map(([title, rows]) => (
          <section key={title} className="rl-group">
            <h2>{title}</h2>
            <ul>
              {rows.map(([what, min]) => (
                <li key={what} className={view === 'role' && !can(role, min) ? 'locked' : undefined}>
                  {view === 'role' && mark(can(role, min))}
                  <span className="rl-what">{what}</span>
                  {view === 'role'
                    ? <span className="rl-min">{can(role, min) ? '' : `Needs ${min}`}</span>
                    : (
                      <span className="rl-compare">
                        {ROLES.map((r) => <span key={r}><small>{r}</small>{mark(can(r, min))}</span>)}
                      </span>
                    )}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <div className="rl-notes">
        <p><b>Role kaise badlein:</b> sirf owner, Users page se. Badalne ke baad us person ko log out karke dobara log in karna hoga.</p>
        <p><b>Safety:</b> sabse chhota role do jisse kaam ho jaye. Editor blog posts delete kar sakta hai aur database me user emails dekh sakta hai. Owner khud ko demote ya disable nahi kar sakta, aur aakhri owner hataya nahi ja sakta.</p>
      </div>
    </div>
  );
}

export const Component = RolesGuidePage;
export default RolesGuidePage;
