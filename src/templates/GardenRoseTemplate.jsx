import InvitationCanvas from '../components/canvas/InvitationCanvas'
import GardenBackdrop from '../components/illustrations/GardenBackdrop'
import TraditionalCouple from '../components/illustrations/TraditionalCouple'
import { RoseCluster } from '../components/ornaments/RoyalArt'
import { formatDate, formatPhone, formatTime, fitNameSize } from '../utils/format'
import { getInviteCopy } from '../utils/localization'

const maroon = '#732731'
const rose = '#B8586C'
const inkSoft = '#7A5A4B'

const centered = {
  position: 'absolute',
  left: 0,
  right: 0,
  padding: '0 120px',
  textAlign: 'center',
}

export default function GardenRoseTemplate({ data, language = 'en' }) {
  const copy = getInviteCopy(language)
  const groomSize = fitNameSize(data.groomName, 48, 26)
  const brideSize = fitNameSize(data.brideName, 48, 26)

  return (
    <InvitationCanvas style={{ background: '#CBEBF4', color: maroon }} creditColor="#6B4A3C">
      <GardenBackdrop />
      <RoseCluster scale={0.5} style={{ position: 'absolute', left: 22, top: 802, opacity: 0.92 }} />
      <RoseCluster scale={0.44} cream style={{ position: 'absolute', right: 18, top: 840, opacity: 0.9 }} />

      <p
        className="devanagari"
        style={{ ...centered, top: 48, fontSize: 17, letterSpacing: '.26em', color: '#7C3A43', fontWeight: 600 }}
      >
        ॥ {copy.shubhVivah} ॥
      </p>
      <p
        className="sans"
        style={{ ...centered, top: 78, fontSize: 11, letterSpacing: '.32em', textTransform: 'uppercase', color: '#6B7C57' }}
      >
        {copy.saveTheDate}
      </p>

      <div
        className="devanagari"
        style={{
          ...centered,
          top: 100,
          height: 58,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: groomSize,
          lineHeight: 1.06,
          fontWeight: 600,
          color: maroon,
          letterSpacing: '-.02em',
          overflow: 'hidden',
          overflowWrap: 'anywhere',
          textShadow: '0 1px 0 rgba(255,255,255,.35)',
        }}
      >
        {data.groomName}
      </div>
      <p style={{ ...centered, top: 156, fontSize: 15, lineHeight: 1.4, color: inkSoft }}>{data.groomParents}</p>

      <div style={{ ...centered, top: 178, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16 }}>
        <span style={{ width: 62, height: 1, background: 'rgba(115,39,49,.35)' }} />
        <span className="script" style={{ fontSize: 36, lineHeight: 1, color: rose, transform: 'translateY(-7px)' }}>
          &amp;
        </span>
        <span style={{ width: 62, height: 1, background: 'rgba(115,39,49,.35)' }} />
      </div>

      <div
        className="devanagari"
        style={{
          ...centered,
          top: 204,
          height: 58,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: brideSize,
          lineHeight: 1.06,
          fontWeight: 600,
          color: maroon,
          letterSpacing: '-.02em',
          overflow: 'hidden',
          overflowWrap: 'anywhere',
          textShadow: '0 1px 0 rgba(255,255,255,.35)',
        }}
      >
        {data.brideName}
      </div>
      <p style={{ ...centered, top: 260, fontSize: 15, lineHeight: 1.4, color: inkSoft }}>{data.brideParents}</p>

      {/* message ribbon hung on the arbour */}
      <div
        style={{
          position: 'absolute',
          left: 198,
          right: 198,
          top: 288,
          background: 'rgba(255,250,239,.87)',
          border: '1px solid rgba(150,112,83,.28)',
          boxShadow: '0 10px 24px -18px rgba(72,51,37,.4)',
          padding: '12px 24px 11px',
          textAlign: 'center',
        }}
      >
        <span style={{ position: 'absolute', left: 28, top: -16, width: 1, height: 16, background: 'rgba(110,78,53,.4)' }} />
        <span style={{ position: 'absolute', right: 28, top: -16, width: 1, height: 16, background: 'rgba(110,78,53,.4)' }} />
        <p
          className="devanagari"
          style={{
            fontSize: 15,
            lineHeight: 1.55,
            color: '#6C4B3A',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}
        >
          {data.invitationMessage}
        </p>
      </div>

      <div style={{ position: 'absolute', left: '50%', top: 620, transform: 'translateX(-50%)' }}>
        <TraditionalCouple width={318} />
      </div>

      {/* fence signs: ceremony + reception */}
      <div
        style={{
          position: 'absolute',
          left: 88,
          top: 1048,
          width: 398,
          height: 196,
          background: 'rgba(255,252,245,.95)',
          border: '1px solid rgba(143,105,74,.36)',
          boxShadow: '0 14px 26px -22px rgba(70,48,32,.55)',
          padding: '16px 20px',
          color: maroon,
        }}
      >
        <p className="sans" style={{ fontSize: 10, letterSpacing: '.26em', textTransform: 'uppercase', color: rose, fontWeight: 700 }}>
          {copy.wedding}
        </p>
        <p className="devanagari" style={{ fontSize: 21, lineHeight: 1.3, marginTop: 3, fontWeight: 600 }}>
          {formatDate(data.weddingDate, language, { withWeekday: true })}
        </p>
        <p className="devanagari" style={{ fontSize: 16, lineHeight: 1.35, color: '#6D4E3E' }}>
          {formatTime(data.weddingTime, language)} · {copy.procession}: {formatTime(data.processionTime, language)}
        </p>
        <div style={{ height: 1, background: 'rgba(143,105,74,.25)', margin: '8px 0' }} />
        <p className="devanagari" style={{ fontSize: 17, lineHeight: 1.35, fontWeight: 600 }}>{data.weddingVenue}</p>
      </div>

      <div
        style={{
          position: 'absolute',
          right: 88,
          top: 1048,
          width: 398,
          height: 196,
          background: 'rgba(255,252,245,.95)',
          border: '1px solid rgba(143,105,74,.36)',
          boxShadow: '0 14px 26px -22px rgba(70,48,32,.55)',
          padding: '16px 20px',
          color: maroon,
        }}
      >
        <p className="sans" style={{ fontSize: 10, letterSpacing: '.26em', textTransform: 'uppercase', color: rose, fontWeight: 700 }}>
          {copy.reception}
        </p>
        <p className="devanagari" style={{ fontSize: 21, lineHeight: 1.3, marginTop: 3, fontWeight: 600 }}>
          {formatDate(data.receptionDate, language, { withWeekday: true })}
        </p>
        <p className="devanagari" style={{ fontSize: 16, lineHeight: 1.35, color: '#6D4E3E' }}>
          {formatTime(data.receptionTime, language)}
        </p>
        <div style={{ height: 1, background: 'rgba(143,105,74,.25)', margin: '8px 0' }} />
        <p className="devanagari" style={{ fontSize: 17, lineHeight: 1.35, fontWeight: 600 }}>{data.receptionVenue}</p>
      </div>

      <p
        className="sans"
        style={{ ...centered, top: 1264, fontSize: 12.5, letterSpacing: '.06em', color: '#5F4638' }}
      >
        {copy.host} · {data.hostName} &nbsp;·&nbsp; {copy.contact} {formatPhone(data.contactNumber, language)}
      </p>
    </InvitationCanvas>
  )
}
