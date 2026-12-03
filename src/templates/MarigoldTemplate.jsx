import InvitationCanvas from '../components/canvas/InvitationCanvas'
import { LeafVineBorder, MarigoldCluster, MarigoldGarland } from '../components/ornaments/MarigoldArt'
import ChibiCouple from '../components/illustrations/ChibiCouple'
import { formatDate, formatPhone, formatTime, fitNameSize } from '../utils/format'
import { getInviteCopy } from '../utils/localization'

const crimson = '#A9253A'
const green = '#4F6539'
const gold = '#C2943F'

const centered = {
  position: 'absolute',
  left: 0,
  right: 0,
  padding: '0 88px',
  textAlign: 'center',
}

export default function MarigoldTemplate({ data, language = 'en' }) {
  const copy = getInviteCopy(language)
  const groomSize = fitNameSize(data.groomName, 58, 28)
  const brideSize = fitNameSize(data.brideName, 58, 28)

  return (
    <InvitationCanvas
      style={{
        background:
          'radial-gradient(circle at 22% 8%, rgba(255,255,255,.65), transparent 42%), radial-gradient(circle at 84% 88%, rgba(246,225,185,.55), transparent 42%), #FCF4E7',
        color: crimson,
      }}
      creditColor="#8F5B28"
    >
      <LeafVineBorder />
      <MarigoldGarland y={36} sag={94} />
      <MarigoldCluster scale={0.47} style={{ position: 'absolute', left: 18, top: 1120, opacity: 0.96 }} />
      <MarigoldCluster scale={0.42} pink style={{ position: 'absolute', left: 900, top: 1148, opacity: 0.92 }} />

      <p
        className="devanagari"
        style={{ ...centered, top: 188, fontSize: 17, letterSpacing: '.22em', color: green }}
      >
        {data.sanskritBlessing}
      </p>

      <div style={{ ...centered, top: 214, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14 }}>
        <span style={{ width: 58, height: 1, background: 'rgba(169,37,58,.35)' }} />
        <p className="sans" style={{ fontSize: 15, letterSpacing: '.25em', textTransform: 'uppercase', fontWeight: 650 }}>
          {copy.invitation}
        </p>
        <span style={{ width: 58, height: 1, background: 'rgba(169,37,58,.35)' }} />
      </div>

      <div
        className="devanagari"
        style={{
          ...centered,
          top: 252,
          height: 74,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: groomSize,
          lineHeight: 1.08,
          fontWeight: 600,
          letterSpacing: '-.02em',
          overflow: 'hidden',
          overflowWrap: 'anywhere',
        }}
      >
        {data.groomName}
      </div>
      <p style={{ ...centered, top: 327, fontSize: 17, lineHeight: 1.45, color: '#7B5B43' }}>{data.groomParents}</p>

      <div style={{ ...centered, top: 348, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 18 }}>
        <span style={{ width: 54, height: 1, background: 'rgba(194,148,63,.65)' }} />
        <span className="script" style={{ fontSize: 42, lineHeight: 1, color: gold, transform: 'translateY(-4px)' }}>
          &amp;
        </span>
        <span style={{ width: 54, height: 1, background: 'rgba(194,148,63,.65)' }} />
      </div>

      <div
        className="devanagari"
        style={{
          ...centered,
          top: 382,
          height: 74,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: brideSize,
          lineHeight: 1.08,
          fontWeight: 600,
          letterSpacing: '-.02em',
          overflow: 'hidden',
          overflowWrap: 'anywhere',
        }}
      >
        {data.brideName}
      </div>
      <p style={{ ...centered, top: 457, fontSize: 17, lineHeight: 1.45, color: '#7B5B43' }}>{data.brideParents}</p>

      <p
        className="devanagari"
        style={{
          ...centered,
          top: 498,
          maxWidth: 760,
          margin: '0 auto',
          fontSize: 17,
          lineHeight: 1.62,
          color: '#6D4A36',
          display: '-webkit-box',
          WebkitLineClamp: 3,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
        }}
      >
        {data.invitationMessage}
      </p>

      {/* Event card */}
      <div
        style={{
          position: 'absolute',
          left: 138,
          right: 138,
          top: 592,
          height: 212,
          border: '1px solid rgba(194,148,63,.58)',
          borderRadius: 6,
          background: 'rgba(255,251,241,.76)',
          boxShadow: '0 16px 34px -26px rgba(94,62,28,.45)',
          padding: '18px 30px',
          display: 'grid',
          gridTemplateColumns: '1fr 1px 1fr',
          gap: 24,
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', minWidth: 0 }}>
          <p className="sans" style={{ fontSize: 11, letterSpacing: '.25em', textTransform: 'uppercase', color: gold, fontWeight: 700 }}>
            {copy.wedding}
          </p>
          <p className="devanagari" style={{ fontSize: 25, lineHeight: 1.25, marginTop: 4, fontWeight: 600 }}>
            {formatDate(data.weddingDate, language, { withWeekday: true })}
          </p>
          <p className="devanagari" style={{ fontSize: 17, lineHeight: 1.45, color: '#75513E' }}>
            {formatTime(data.weddingTime, language)}
          </p>
          <p className="sans" style={{ fontSize: 13, lineHeight: 1.4, color: '#8A6C54', marginTop: 5 }}>
            {copy.procession}: {formatTime(data.processionTime, language)}
          </p>
        </div>
        <span style={{ background: 'linear-gradient(transparent, rgba(194,148,63,.5), transparent)' }} />
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', minWidth: 0 }}>
          <p className="sans" style={{ fontSize: 11, letterSpacing: '.25em', textTransform: 'uppercase', color: gold, fontWeight: 700 }}>
            {copy.venue}
          </p>
          <p className="devanagari" style={{ fontSize: 23, lineHeight: 1.3, marginTop: 5, fontWeight: 600 }}>
            {data.weddingVenue}
          </p>
          <p className="sans" style={{ fontSize: 13, lineHeight: 1.5, color: '#8A6C54', marginTop: 4 }}>
            {copy.host}: {data.hostName}
          </p>
        </div>
      </div>

      <div style={{ position: 'absolute', left: '50%', top: 822, transform: 'translateX(-50%)' }}>
        <ChibiCouple width={430} />
      </div>

      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: 1202,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 14,
        }}
      >
        <span style={{ width: 36, height: 1, background: 'rgba(79,101,57,.4)' }} />
        <p className="sans" style={{ fontSize: 14, color: '#6B4C38', letterSpacing: '.03em' }}>
          {copy.contact} · {formatPhone(data.contactNumber, language)}
        </p>
        <span style={{ width: 36, height: 1, background: 'rgba(79,101,57,.4)' }} />
      </div>
      <p
        className="devanagari"
        style={{ ...centered, top: 1248, fontSize: 15, color: green, letterSpacing: '.06em' }}
      >
        {copy.host} · {data.hostName}
      </p>
    </InvitationCanvas>
  )
}
