import { useEffect, useState } from 'react';
import { listUsers, usersApi } from '../../lib/admin/users';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../components/ui/Toast';
import Skeleton from '../../components/ui/Skeleton';
import ConfirmDialog from '../../components/ui/ConfirmDialog';

const ROLES = ['user', 'editor', 'admin', 'owner'];

export default function UsersPage() {
  const { user: currentUser, refreshToken } = useAuth();
  const { showToast } = useToast();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pendingRoleChange, setPendingRoleChange] = useState(null); // { uid, role, email }

  const load = async () => {
    setLoading(true);
    try {
      setUsers(await listUsers());
    } catch (err) {
      showToast(err?.message || 'Users load nahi ho paaye.', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const applyRoleChange = async () => {
    const { uid, role } = pendingRoleChange;
    try {
      await usersApi.setRole(uid, role);
      showToast('Role update ho gaya.');
      if (uid === currentUser?.uid) await refreshToken();
      load();
    } catch (err) {
      showToast(err.message || 'Role change fail ho gaya.', 'error');
      load(); // revert the <select> to the real current role
    }
  };

  const toggleDisabled = async (u) => {
    try {
      if (u.disabled) await usersApi.enable(u.uid);
      else await usersApi.disable(u.uid);
      showToast(u.disabled ? 'Enabled.' : 'Disabled.');
      load();
    } catch (err) {
      showToast(err.message || 'Action fail ho gayi.', 'error');
    }
  };

  return (
    <div>
      <div className="admin-topbar">
        <h1 className="admin-h1">Users</h1>
      </div>

      {loading ? (
        <Skeleton height="200px" />
      ) : (
        <table className="admin-table">
          <thead>
            <tr>
              <th>Email</th>
              <th>Role</th>
              <th>Status</th>
              <th>Joined</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.uid}>
                <td style={{ color: 'var(--text)' }}>{u.email}</td>
                <td>
                  <select
                    className="admin-select"
                    style={{ width: 'auto', padding: '4px 8px', fontSize: '.8rem' }}
                    value={u.role || 'user'}
                    onChange={(e) => setPendingRoleChange({ uid: u.uid, role: e.target.value, email: u.email })}
                  >
                    {ROLES.map((r) => (
                      <option key={r} value={r}>
                        {r}
                      </option>
                    ))}
                  </select>
                </td>
                <td>{u.disabled ? <span style={{ color: '#f56565' }}>Disabled</span> : <span style={{ color: 'var(--accent)' }}>Active</span>}</td>
                <td>{u.createdAt ? new Date(u.createdAt).toLocaleDateString('en-IN') : '—'}</td>
                <td>
                  <button type="button" className="btn-ghost" style={{ padding: '4px 10px', fontSize: '.76rem' }} onClick={() => toggleDisabled(u)}>
                    {u.disabled ? 'Enable' : 'Disable'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <ConfirmDialog
        open={!!pendingRoleChange}
        title={`Change ${pendingRoleChange?.email}'s role to "${pendingRoleChange?.role}"?`}
        body="Unke refresh tokens turant revoke ho jaayenge — unhe naya token milne ke liye refresh/re-login karna padega."
        confirmLabel="Confirm"
        onConfirm={applyRoleChange}
        onClose={() => setPendingRoleChange(null)}
      />
    </div>
  );
}
export const Component = UsersPage;
