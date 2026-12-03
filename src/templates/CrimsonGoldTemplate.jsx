import InvitationCanvas from '../components/canvas/InvitationCanvas'
import Ganesha from '../components/ornaments/Ganesha'
import { CornerFlourish } from '../components/ornaments/Botanical'
import ClaspedHands from '../components/illustrations/ClaspedHands'
import { formatDate, formatPhone, formatTime, fitNameSize } from '../utils/format'
import { getInviteCopy } from '../utils/localization'

const gold = '#E6C98F'
const cream = '#F8EBCB'

const centered = {
  position: 'absolute',
  left: 0,
  right: 0,
  padding: '0 120px',
  textAlign: 'center',
}

export default function CrimsonGoldTemplate({ data, language = 'en' }) {
  const copy = getInviteCopy(language)
  const groomSize = fitNameSize(data.groomName, 54, 28)
  const brideSize = fitNameSize(data.brideName, 54, 28)

  return (
    <InvitationCanvas
      style={{
        background:
          'radial-gradient(ellipse at 50% 30%, rgba(139,20,22,.75), transparent 62%), radial-gradient(circle at 12% 92%, rgba(80,2,4,.9), transparent 46%), #7C0607',
        color: cream,
      }}
      creditColor="#E6C98F"
      creditTheme="dark"
    >
      {/* damask texture */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          opacity: 0.3,
          backgroundImage:
            'radial-gradient(circle at 25% 25%, rgba(255,224,160,.12) 0 1px, transparent 1.5px), radial-gradient(circle at 75% 75%, rgba(255,224,160,.1) 0 1px, transparent 1.5px)',
          backgroundSize: '26px 26px',
        }}
      />

      <div style={{ position: 'absolute', inset: 26, border: '1.5px solid rgba(230,201,143,.78)' }} />
      <div style={{ position: 'absolute', inset: 38, border: '0.7px solid rgba(230,201,143,.42)' }} />
      <CornerFlourish size={220} color={gold} opacity={0.62} rotate={0} className="absolute left-6 top-6" />
      <CornerFlourish size={220} color={gold} opacity={0.62} rotate={90} className="absolute right-6 top-6" />
      <CornerFlourish size={220} color={gold} opacity={0.62} rotate={270} className="absolute bottom-6 left-6" />
      <CornerFlourish size={220} color={gold} opacity={0.62} rotate={180} className="absolute bottom-6 right-6" />

      <div style={{ position: 'absolute', left: '50%', top: 48, transform: 'translateX(-50%)' }}>
        <Ganesha size={118} color={gold} opacity={0.97} />
      </div>

      <p
        className="devanagari"
        style={{ ...centered, top: 170, fontSize: 16.5, letterSpacing: '.18em', color: 'rgba(248,235,203,.85)' }}
      >
        {data.sanskritBlessing}
      </p>

      <p
        className="devanagari"
        style={{
          ...centered,
          top: 202,
          fontSize: 47,
          lineHeight: 1.15,
          fontWeight: 600,
          color: gold,
          letterSpacing: '.06em',
          textShadow: '0 2px 22px rgba(230,201,143,.16)',
        }}
      >
        शुभ बिबाह
      </p>

      <div style={{ ...centered, top: 256, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 15 }}>
        <span style={{ width: 86, height: 1, background: 'rgba(230,201,143,.45)' }} />
        <span style={{ width: 5, height: 5, border: '1px solid rgba(230,201,143,.65)', transform: 'rotate(45deg)' }} />
        <span style={{ width: 86, height: 1, background: 'rgba(230,201,143,.45)' }} />
      </div>

      <div
        className="devanagari"
        style={{
          ...centered,
          top: 284,
          height: 66,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: groomSize,
          lineHeight: 1.08,
          fontWeight: 600,
          color: cream,
          letterSpacing: '-.015em',
          overflow: 'hidden',
          overflowWrap: 'anywhere',
        }}
      >
        {data.groomName}
      </div>
      <p style={{ ...centered, top: 348, fontSize: 15.5, lineHeight: 1.4, color: 'rgba(248,235,203,.66)' }}>
        {data.groomParents}
      </p>

      <div style={{ ...centered, top: 366, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16 }}>
        <span style={{ width: 72, height: 1, background: 'rgba(230,201,143,.4)' }} />
        <span className="script" style={{ fontSize: 30, lineHeight: 1, color: gold, transform: 'translateY(0)' }}>
          &amp;
        </span>
        <span style={{ width: 72, height: 1, background: 'rgba(230,201,143,.4)' }} />
      </div>

      <div
        className="devanagari"
        style={{
          ...centered,
          top: 394,
          height: 66,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: brideSize,
          lineHeight: 1.08,
          fontWeight: 600,
          color: cream,
          letterSpacing: '-.015em',
          overflow: 'hidden',
          overflowWrap: 'anywhere',
        }}
      >
        {data.brideName}
      </div>
      <p style={{ ...centered, top: 461, fontSize: 15.5, lineHeight: 1.4, color: 'rgba(248,235,203,.66)' }}>
        {data.brideParents}
      </p>

      <p
        className="devanagari"
        style={{
          ...centered,
          top: 496,
          maxWidth: 720,
          margin: '0 auto',
          fontSize: 16,
          lineHeight: 1.6,
          color: 'rgba(248,235,203,.76)',
          display: '-webkit-box',
          WebkitLineClamp: 3,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
        }}
      >
        {data.invitationMessage}
      </p>

      <div style={{ position: 'absolute', left: '50%', top: 578, transform: 'translateX(-50%)' }}>
        <ClaspedHands width={330} color={gold} opacity={0.95} />
      </div>

      {/* four-column event grid */}
      <div
        style={{
          position: 'absolute',
          left: 72,
          right: 72,
          top: 802,
          height: 244,
          borderTop: '1px solid rgba(230,201,143,.5)',
          borderBottom: '1px solid rgba(230,201,143,.5)',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr 1fr 1fr',
          alignItems: 'center',
        }}
      >
        <div style={{ padding: '0 22px', textAlign: 'center', minWidth: 0 }}>
          <p className="sans" style={{ fontSize: 10, letterSpacing: '.24em', textTransform: 'uppercase', color: gold, fontWeight: 600 }}>
            {copy.date}
          </p>
          <p className="devanagari" style={{ fontSize: 21, lineHeight: 1.35, marginTop: 6, color: cream, fontWeight: 600 }}>
            {formatDate(data.weddingDate, language, { withWeekday: true })}
          </p>
        </div>
        <div style={{ padding: '0 22px', textAlign: 'center', borderLeft: '1px solid rgba(230,201,143,.26)', minWidth: 0 }}>
          <p className="sans" style={{ fontSize: 10, letterSpacing: '.24em', textTransform: 'uppercase', color: gold, fontWeight: 600 }}>
            {copy.time}
          </p>
          <p className="devanagari" style={{ fontSize: 21, lineHeight: 1.35, marginTop: 6, color: cream, fontWeight: 600 }}>
            {formatTime(data.weddingTime, language)}
          </p>
          <p className="sans" style={{ fontSize: 11, lineHeight: 1.45, marginTop: 7, color: 'rgba(248,235,203,.55)' }}>
            {copy.procession}
            <br />
            {formatTime(data.processionTime, language)}
          </p>
        </div>
        <div style={{ padding: '0 22px', textAlign: 'center', borderLeft: '1px solid rgba(230,201,143,.26)', minWidth: 0 }}>
          <p className="sans" style={{ fontSize: 10, letterSpacing: '.24em', textTransform: 'uppercase', color: gold, fontWeight: 600 }}>
            {copy.venue}
          </p>
          <p className="devanagari" style={{ fontSize: 19, lineHeight: 1.4, marginTop: 6, color: cream, fontWeight: 600 }}>
            {data.weddingVenue}
          </p>
        </div>
        <div style={{ padding: '0 22px', textAlign: 'center', borderLeft: '1px solid rgba(230,201,143,.26)', minWidth: 0 }}>
          <p className="sans" style={{ fontSize: 10, letterSpacing: '.24em', textTransform: 'uppercase', color: gold, fontWeight: 600 }}>
            {copy.reception}
          </p>
          <p className="devanagari" style={{ fontSize: 18, lineHeight: 1.4, marginTop: 6, color: cream, fontWeight: 600 }}>
            {formatDate(data.receptionDate, language)}
          </p>
          <p className="devanagari" style={{ fontSize: 15, lineHeight: 1.45, marginTop: 4, color: 'rgba(248,235,203,.7)' }}>
            {formatTime(data.receptionTime, language)}
            <br />
            {data.receptionVenue}
          </p>
        </div>
      </div>

      <div style={{ ...centered, top: 1082, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16 }}>
        <span style={{ width: 54, height: 1, background: 'rgba(230,201,143,.34)' }} />
        <p className="sans" style={{ fontSize: 13, letterSpacing: '.08em', color: 'rgba(248,235,203,.74)', textTransform: 'uppercase' }}>
          {copy.host} · {data.hostName}
        </p>
        <span style={{ width: 54, height: 1, background: 'rgba(230,201,143,.34)' }} />
      </div>
      <p
        className="sans"
        style={{ ...centered, top: 1110, fontSize: 12.5, letterSpacing: '.06em', color: 'rgba(248,235,203,.55)' }}
      >
        {copy.contact}: {formatPhone(data.contactNumber, language)}
      </p>

      <p
        className="devanagari"
        style={{ ...centered, top: 1196, fontSize: 17, letterSpacing: '.28em', color: 'rgba(230,201,143,.55)' }}
      >
        ॥ शुभम् ॥
      </p>
    </InvitationCanvas>
  )
}
