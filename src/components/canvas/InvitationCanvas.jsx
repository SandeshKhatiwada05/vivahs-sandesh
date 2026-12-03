export function CreatorCredit({ color = '#8B1E2D', opacity = 0.55, theme = 'light' }) {
  return (
    <span
      className="invitation-credit"
      style={{
        position: 'absolute',
        right: '30px',
        bottom: '24px',
        zIndex: 30,
        fontFamily: 'Marcellus, Georgia, serif',
        fontSize: '10px',
        lineHeight: 1,
        letterSpacing: '0.14em',
        color,
        opacity,
        textShadow: theme === 'dark' ? '0 1px 2px rgba(0,0,0,.35)' : 'none',
        pointerEvents: 'none',
        userSelect: 'none',
      }}
    >
      @sandeshkhatiwadaa
    </span>
  )
}

/**
 * Every design is mounted on this exact 1080×1350 stage. The credit is part
 * of the artwork, so it is captured by PNG, PDF and print exports.
 */
export default function InvitationCanvas({
  children,
  className = '',
  style,
  creditColor = '#8B1E2D',
  creditTheme = 'light',
  grain = true,
}) {
  return (
    <div
      className={`invitation-canvas ${className}`}
      style={style}
      data-invitation-canvas="true"
    >
      {children}
      {grain ? <div className="canvas-grain" aria-hidden="true" /> : null}
      <CreatorCredit color={creditColor} theme={creditTheme} />
    </div>
  )
}
