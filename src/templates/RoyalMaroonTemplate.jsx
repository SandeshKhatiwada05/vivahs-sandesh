import InvitationCanvas from '../components/canvas/InvitationCanvas'
import Ganesha from '../components/ornaments/Ganesha'
import { GoldFoliage, RoseCluster, RoyalDivider, TempleBell } from '../components/ornaments/RoyalArt'
import { CornerFlourish } from '../components/ornaments/Botanical'
import TraditionalCouple from '../components/illustrations/TraditionalCouple'
import { formatDate, formatPhone, formatTime, fitNameSize } from '../utils/format'
import { getInviteCopy } from '../utils/localization'

const gold = '#D9B36A'
const cream = '#F7E9C9'

const centered = {
  position: 'absolute',
  left: 0,
  right: 0,
  padding: '0 120px',
  textAlign: 'center',
}

export default function RoyalMaroonTemplate({ data, language = 'en' }) {
  const copy = getInviteCopy(language)
  const groomSize = fitNameSize(data.groomName, 58, 28)
  const brideSize = fitNameSize(data.brideName, 58, 28)

  return (
    <InvitationCanvas
      style={{
        background:
          'radial-gradient(ellipse at 50% 34%, rgba(133,36,45,.55), transparent 58%), radial-gradient(circle at 14% 90%, rgba(86,16,25,.8), transparent 45%), #3A1118',
        color: cream,
      }}
      creditColor="#D9B36A"
      creditTheme="dark"
    >
      {/* subtle woven texture */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          opacity: 0.35,
          backgroundImage:
            'repeating-linear-gradient(45deg, rgba(255,226,173,.035) 0 1px, transparent 1px 7px), repeating-linear-gradient(-45deg, rgba(255,226,173,.025) 0 1px, transparent 1px 7px)',
        }}
      />

      {/* double gold frame */}
      <div style={{ position: 'absolute', inset: 28, border: '1.5px solid rgba(217,179,106,.68)' }} />
      <div style={{ position: 'absolute', inset: 40, border: '0.7px solid rgba(217,179,106,.4)' }} />
      <CornerFlourish size={180} color={gold} opacity={0.55} rotate={0} className="absolute left-7 top-7" />
      <CornerFlourish size={180} color={gold} opacity={0.55} rotate={90} className="absolute right-7 top-7" />
      <CornerFlourish size={180} color={gold} opacity={0.55} rotate={270} className="absolute bottom-7 left-7" />
      <CornerFlourish size={180} color={gold} opacity={0.55} rotate={180} className="absolute bottom-7 right-7" />

      <GoldFoliage width={300} style={{ position: 'absolute', left: 54, top: 48 }} opacity={0.52} />
      <GoldFoliage width={300} flip style={{ position: 'absolute', right: 54, top: 48 }} opacity={0.52} />

      {/* hanging temple bells */}
      <TempleBell width={104} style={{ position: 'absolute', left: 76, top: -20 }} />
      <TempleBell width={104} flip style={{ position: 'absolute', right: 76, top: -20 }} />
      <TempleBell width={62} style={{ position: 'absolute', left: 236, top: -34, opacity: 0.82 }} />
      <TempleBell width={62} flip style={{ position: 'absolute', right: 236, top: -34, opacity: 0.82 }} />

      <div style={{ position: 'absolute', left: '50%', top: 54, transform: 'translateX(-50%)' }}>
        <Ganesha size={145} color={gold} opacity={0.96} />
      </div>

      <p
        className="devanagari"
        style={{ ...centered, top: 200, fontSize: 16, letterSpacing: '.24em', color: '#E7CB8D' }}
      >
        {data.sanskritBlessing}
      </p>

      <div style={{ ...centered, top: 228, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14 }}>
        <span style={{ width: 42, height: 1, background: 'rgba(217,179,106,.5)' }} />
        <p className="sans" style={{ fontSize: 13, letterSpacing: '.3em', textTransform: 'uppercase', color: gold }}>
          {copy.invitation}
        </p>
        <span style={{ width: 42, height: 1, background: 'rgba(217,179,106,.5)' }} />
      </div>

      <div
        className="devanagari"
        style={{
          ...centered,
          top: 264,
          height: 72,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: groomSize,
          lineHeight: 1.08,
          fontWeight: 600,
          color: '#EDD49B',
          letterSpacing: '-.015em',
          overflow: 'hidden',
          overflowWrap: 'anywhere',
          textShadow: '0 2px 18px rgba(244,211,94,.16)',
        }}
      >
        {data.groomName}
      </div>
      <p style={{ ...centered, top: 336, fontSize: 16, lineHeight: 1.4, color: 'rgba(247,233,201,.72)' }}>
        {data.groomParents}
      </p>

      <div style={{ ...centered, top: 356, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16 }}>
        <span style={{ width: 70, height: 1, background: 'rgba(217,179,106,.45)' }} />
        <span className="script" style={{ fontSize: 38, lineHeight: 1, color: gold, transform: 'translateY(-4px)' }}>
          &amp;
        </span>
        <span style={{ width: 70, height: 1, background: 'rgba(217,179,106,.45)' }} />
      </div>

      <div
        className="devanagari"
        style={{
          ...centered,
          top: 386,
          height: 72,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: brideSize,
          lineHeight: 1.08,
          fontWeight: 600,
          color: '#EDD49B',
          letterSpacing: '-.015em',
          overflow: 'hidden',
          overflowWrap: 'anywhere',
          textShadow: '0 2px 18px rgba(244,211,94,.16)',
        }}
      >
        {data.brideName}
      </div>
      <p style={{ ...centered, top: 458, fontSize: 16, lineHeight: 1.4, color: 'rgba(247,233,201,.72)' }}>
        {data.brideParents}
      </p>

      <p
        className="devanagari"
        style={{
          ...centered,
          top: 494,
          maxWidth: 730,
          margin: '0 auto',
          fontSize: 17,
          lineHeight: 1.62,
          color: 'rgba(247,233,201,.82)',
          display: '-webkit-box',
          WebkitLineClamp: 3,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
        }}
      >
        {data.invitationMessage}
      </p>

      <div style={{ position: 'absolute', left: '50%', top: 558, transform: 'translateX(-50%)' }}>
        <RoyalDivider width={270} color={gold} />
      </div>

      {/* date / time / venue block */}
      <div
        style={{
          position: 'absolute',
          left: 128,
          right: 128,
          top: 600,
          height: 114,
          borderTop: '0.8px solid rgba(217,179,106,.42)',
          borderBottom: '0.8px solid rgba(217,179,106,.42)',
          display: 'grid',
          gridTemplateColumns: '1fr 1px 1fr 1px 1.15fr',
          alignItems: 'center',
          gap: 18,
          padding: '0 10px',
        }}
      >
        <div style={{ textAlign: 'center', minWidth: 0 }}>
          <p className="sans" style={{ fontSize: 10, letterSpacing: '.26em', textTransform: 'uppercase', color: gold, fontWeight: 600 }}>
            {copy.date}
          </p>
          <p className="devanagari" style={{ fontSize: 23, lineHeight: 1.3, marginTop: 5, color: cream, fontWeight: 600 }}>
            {formatDate(data.weddingDate, language, { withWeekday: true })}
          </p>
        </div>
        <span style={{ height: 58, background: 'rgba(217,179,106,.34)' }} />
        <div style={{ textAlign: 'center', minWidth: 0 }}>
          <p className="sans" style={{ fontSize: 10, letterSpacing: '.26em', textTransform: 'uppercase', color: gold, fontWeight: 600 }}>
            {copy.time}
          </p>
          <p className="devanagari" style={{ fontSize: 23, lineHeight: 1.3, marginTop: 5, color: cream, fontWeight: 600 }}>
            {formatTime(data.weddingTime, language)}
          </p>
          <p className="sans" style={{ fontSize: 11, lineHeight: 1.4, color: 'rgba(247,233,201,.62)' }}>
            {copy.procession}: {formatTime(data.processionTime, language)}
          </p>
        </div>
        <span style={{ height: 58, background: 'rgba(217,179,106,.34)' }} />
        <div style={{ textAlign: 'center', minWidth: 0 }}>
          <p className="sans" style={{ fontSize: 10, letterSpacing: '.26em', textTransform: 'uppercase', color: gold, fontWeight: 600 }}>
            {copy.venue}
          </p>
          <p className="devanagari" style={{ fontSize: 21, lineHeight: 1.35, marginTop: 5, color: cream, fontWeight: 600 }}>
            {data.weddingVenue}
          </p>
        </div>
      </div>

      <p
        className="sans"
        style={{ ...centered, top: 720, fontSize: 13, letterSpacing: '.04em', color: 'rgba(247,233,201,.62)' }}
      >
        {copy.reception} · {formatDate(data.receptionDate, language)} · {formatTime(data.receptionTime, language)} ·{' '}
        {data.receptionVenue}
      </p>

      <RoseCluster scale={0.55} cream style={{ position: 'absolute', left: -18, top: 300, opacity: 0.9 }} />
      <RoseCluster scale={0.52} style={{ position: 'absolute', right: -12, top: 320, opacity: 0.78 }} />
      <RoseCluster scale={0.48} cream style={{ position: 'absolute', left: 20, top: 900, opacity: 0.75 }} />

      <div style={{ position: 'absolute', left: '50%', top: 742, transform: 'translateX(-50%)' }}>
        <TraditionalCouple width={330} theme="dark" />
      </div>

      <p
        className="sans"
        style={{
          ...centered,
          top: 1170,
          fontSize: 13,
          letterSpacing: '.08em',
          color: 'rgba(247,233,201,.7)',
          textTransform: 'uppercase',
        }}
      >
        {copy.host} · {data.hostName}
      </p>
      <p
        className="sans"
        style={{ ...centered, top: 1196, fontSize: 12.5, letterSpacing: '.06em', color: 'rgba(247,233,201,.55)' }}
      >
        {copy.contact}: {formatPhone(data.contactNumber, language)}
      </p>
    </InvitationCanvas>
  )
}
