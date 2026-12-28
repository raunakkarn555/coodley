import { ICONS } from '../../config/icons';

/** Stroke icon from the shared icon set (src/config/icons.js).
 *  `inline` aligns it with surrounding text (use it instead of an emoji). */
export default function Icon({ name, size = 14, color = 'currentColor', strokeWidth = 2, inline = false, style, className }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={className}
      style={inline ? { verticalAlign: '-0.18em', flexShrink: 0, ...style } : style}
      dangerouslySetInnerHTML={{ __html: ICONS[name] || '' }}
    />
  );
}
