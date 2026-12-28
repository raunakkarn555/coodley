import Icon from '../ui/Icon';
import { builtinAvatarById } from '../../config/avatars';

function initialsOf(name, email) {
  const source = name || email || '?';
  return source
    .split(/\s+/)
    .map((w) => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
}

export default function Avatar({ photoURL, displayName, email, size = 40 }) {
  const style = { width: size, height: size, borderRadius: '50%', flexShrink: 0 };

  if (photoURL?.startsWith('builtin:')) {
    const preset = builtinAvatarById(photoURL.replace('builtin:', ''));
    return (
      <div style={{ ...style, background: preset.color + '33', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: size * 0.55 }}>
        <Icon name={preset.icon} size={Math.round(size * 0.5)} color={preset.color} />
      </div>
    );
  }

  if (photoURL) {
    return <img src={photoURL} alt={displayName || 'Avatar'} style={{ ...style, objectFit: 'cover' }} referrerPolicy="no-referrer" />;
  }

  return (
    <div style={{ ...style, background: 'var(--accent-dim)', color: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-head)', fontSize: size * 0.4 }}>
      {initialsOf(displayName, email)}
    </div>
  );
}
