import InvitationCanvas from '../components/canvas/InvitationCanvas'
import { MithilaBorder, MithilaFish, MithilaLotus, MithilaParrot, MithilaSun } from '../components/ornaments/MithilaArt'
import MithilaCouple from '../components/illustrations/MithilaCouple'
import { formatDate, formatPhone, formatTime, fitNameSize } from '../utils/format'
import { getInviteCopy } from '../utils/localization'

const ink = '#33201A'
const red = '#A9362A'
const ochre = '#B8791F'
const indigo = '#23425F'
const cream = '#F7E8C8'

const centered = {
  position: 'absolute',
  left: 0,
  right: 0,
  padding: '0 130px',
  textAlign: 'center',
}

/** Painted kohbar chamber that frames the couple. */
function KohbarPanel() {
  return (
    <svg
      width="800"
      height="520"
      viewBox="0 0 800 520"
      fill="none"
      aria-hidden="true"
      style={{ position: 'absolute', left: 140, top: 402 }}
    >
      <rect width="800" height="520" fill="#F6E7C7" />
      <rect x="7" y="7" width="786" height="506" stroke={ink} strokeWidth="3" />
      <rect x="15" y="15" width="770" height="490" stroke={red} strokeWidth="1" />
      {/* side panels */}
      <rect x="24" y="24" width="140" height="472" fill="#EFDDB7" stroke={ink} strokeWidth="1.4" />
      <rect x="636" y="24" width="140" height="472" fill="#EFDDB7" stroke={ink} strokeWidth="1.4" />
      {Array.from({ length: 9 }).map((_, index) => (
        <g key={index}>
          <path d={`M32 ${54 + index * 48}l46-25 46 25-46 25Z`} fill={index % 2 ? red : ochre} stroke={ink} strokeWidth="1" opacity="0.82" />
          <path d={`M722 ${54 + index * 48}l46-25 46 25-46 25Z`} fill={index % 2 ? ochre : red} stroke={ink} strokeWidth="1" opacity="0.82" />
        </g>
      ))}
      <g transform="translate(92 250) rotate(90)">
        <MithilaFish width={100} color={indigo} accent={ochre} />
      </g>
      <g transform="translate(700 250) rotate(90)">
        <MithilaFish width={100} color={red} accent={ochre} />
      </g>
      {/* arch */}
      <path
        d="M172 496V216c0-104 102-162 228-162s228 58 228 162v280Z"
        fill="#FBF0D8"
        stroke={ink}
        strokeWidth="3.4"
      />
      <path
        d="M190 496V222c0-92 94-142 210-142s210 50 210 142v274"
        stroke={red}
        strokeWidth="1.6"
      />
      <path
        d="M210 496V228c0-79 84-122 190-122s190 43 190 122v268"
        stroke={ochre}
        strokeWidth="1.2"
        strokeDasharray="3 7"
      />
      {/* arch crown lotus */}
      <g transform="translate(340 58)">
        <MithilaLotus size={120} petal={red} accent={ochre} />
      </g>
      {/* arch bands */}
      <path d="M236 496V250M564 496V250" stroke={ink} strokeWidth="1.2" opacity="0.5" />
      {Array.from({ length: 10 }).map((_, index) => (
        <g key={index}>
          <path d={`M246 ${280 + index * 22}l12-7 12 7-12 7Z`} fill={index % 2 ? red : ochre} opacity="0.7" />
          <path d={`M530 ${280 + index * 22}l12-7 12 7-12 7Z`} fill={index % 2 ? ochre : red} opacity="0.7" />
        </g>
      ))}
      {/* floor line */}
      <path d="M173 496h454" stroke={ink} strokeWidth="2" />
      <path d="M194 505h412" stroke={red} strokeWidth="1" />
      <g transform="translate(352 474)">
        <MithilaLotus size={96} petal={ochre} accent={red} />
      </g>
      {/* corner peacocks / parrots */}
      <g transform="translate(30 388)">
        <MithilaParrot width={66} body={indigo} wing={red} accent={ochre} />
      </g>
      <g transform="translate(704 388)">
        <MithilaParrot width={66} body={red} wing={indigo} accent={ochre} flip />
      </g>
    </svg>
  )
}

function EventCard({ title, children, style }) {
  return (
    <div
      style={{
        position: 'absolute',
        width: 422,
        height: 202,
        background: '#F7E8C8',
        border: `3px solid ${ink}`,
        boxShadow: `inset 0 0 0 4px #F7E8C8, inset 0 0 0 5px ${red}`,
        padding: '16px 22px 14px',
        color: ink,
        ...style,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
        <span style={{ width: 20, height: 1, background: red }} />
        <p
          className="sans"
          style={{ fontSize: 10, letterSpacing: '.2em', textTransform: 'uppercase', color: red, fontWeight: 700 }}
        >
          {title}
        </p>
        <span style={{ flex: 1, height: 1, background: 'rgba(169,54,42,.4)' }} />
      </div>
      {children}
    </div>
  )
}

export default function MithilaTemplate({ data, language = 'en' }) {
  const copy = getInviteCopy(language)
  const groomSize = fitNameSize(data.groomName, 52, 26)
  const brideSize = fitNameSize(data.brideName, 52, 26)
  const nameFont = "'Noto Serif Devanagari', 'Cormorant Garamond', serif"

  return (
    <InvitationCanvas
      style={{
        background:
          'radial-gradient(circle at 50% 20%, rgba(255,250,236,.8), transparent 60%), repeating-linear-gradient(45deg, rgba(160,110,40,.025) 0 1px, transparent 1px 6px), #F3E3C3',
        color: ink,
      }}
      creditColor="#6B4B2B"
    >
      <MithilaBorder />

      <div style={{ position: 'absolute', left: '50%', top: 40, transform: 'translateX(-50%)' }}>
        <MithilaSun size={78} color={ochre} petal={red} />
      </div>

      <p
        className="devanagari"
        style={{ ...centered, top: 124, fontSize: 17, letterSpacing: '.2em', color: red, fontWeight: 600 }}
      >
        ॥ {copy.shubhVivah} ॥
      </p>

      <div
        className="devanagari"
        style={{
          ...centered,
          top: 152,
          height: 64,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: nameFont,
          fontSize: groomSize,
          lineHeight: 1.08,
          fontWeight: 700,
          color: indigo,
          overflow: 'hidden',
          overflowWrap: 'anywhere',
        }}
      >
        {data.groomName}
      </div>
      <p className="devanagari" style={{ ...centered, top: 216, fontSize: 15, lineHeight: 1.4, color: '#6C4C36' }}>
        {data.groomParents}
      </p>

      <div style={{ ...centered, top: 232, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14 }}>
        <span style={{ width: 60, height: 1, background: 'rgba(169,54,42,.45)' }} />
        <p className="devanagari" style={{ fontSize: 28, lineHeight: 1, color: red, fontWeight: 700 }}>स</p>
        <span style={{ width: 60, height: 1, background: 'rgba(169,54,42,.45)' }} />
      </div>

      <div
        className="devanagari"
        style={{
          ...centered,
          top: 256,
          height: 64,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: nameFont,
          fontSize: brideSize,
          lineHeight: 1.08,
          fontWeight: 700,
          color: red,
          overflow: 'hidden',
          overflowWrap: 'anywhere',
        }}
      >
        {data.brideName}
      </div>
      <p className="devanagari" style={{ ...centered, top: 320, fontSize: 15, lineHeight: 1.4, color: '#6C4C36' }}>
        {data.brideParents}
      </p>

      <p
        className="devanagari"
        style={{
          ...centered,
          top: 350,
          maxWidth: 720,
          margin: '0 auto',
          fontSize: 16,
          lineHeight: 1.55,
          color: '#614331',
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
        }}
      >
        {data.invitationMessage}
      </p>

      <KohbarPanel />
      <div style={{ position: 'absolute', left: '50%', top: 484, transform: 'translateX(-50%)' }}>
        <MithilaCouple width={404} />
      </div>

      <div style={{ position: 'absolute', left: 44, top: 218 }}>
        <MithilaParrot width={70} body={red} wing={indigo} accent={ochre} />
      </div>
      <div style={{ position: 'absolute', right: 44, top: 218 }}>
        <MithilaParrot width={70} body={indigo} wing={red} accent={ochre} flip />
      </div>

      <EventCard title={copy.wedding} style={{ left: 88, top: 936 }}>
        <p className="devanagari" style={{ fontSize: 20, lineHeight: 1.3, fontWeight: 700, color: red }}>
          {formatDate(data.weddingDate, language, { withWeekday: true })}
        </p>
        <p className="devanagari" style={{ fontSize: 15.5, lineHeight: 1.4, color: '#5E4130', marginTop: 2 }}>
          {formatTime(data.weddingTime, language)} · {copy.procession}: {formatTime(data.processionTime, language)}
        </p>
        <div style={{ height: 1, background: 'rgba(51,32,26,.25)', margin: '7px 0' }} />
        <p className="devanagari" style={{ fontSize: 16.5, lineHeight: 1.4, fontWeight: 600 }}>{data.weddingVenue}</p>
      </EventCard>

      <EventCard title={copy.reception} style={{ right: 88, top: 936 }}>
        <p className="devanagari" style={{ fontSize: 20, lineHeight: 1.3, fontWeight: 700, color: red }}>
          {formatDate(data.receptionDate, language, { withWeekday: true })}
        </p>
        <p className="devanagari" style={{ fontSize: 15.5, lineHeight: 1.4, color: '#5E4130', marginTop: 2 }}>
          {formatTime(data.receptionTime, language)}
        </p>
        <div style={{ height: 1, background: 'rgba(51,32,26,.25)', margin: '7px 0' }} />
        <p className="devanagari" style={{ fontSize: 16.5, lineHeight: 1.4, fontWeight: 600 }}>{data.receptionVenue}</p>
      </EventCard>

      <p
        className="sans"
        style={{ ...centered, top: 1158, fontSize: 13, letterSpacing: '.05em', color: '#614331' }}
      >
        {copy.host} · {data.hostName} &nbsp;·&nbsp; {copy.contact} {formatPhone(data.contactNumber, language)}
      </p>

      <div style={{ position: 'absolute', left: 58, top: 1196, opacity: 0.9 }}>
        <MithilaFish width={132} color={red} accent={ochre} />
      </div>
      <div style={{ position: 'absolute', right: 58, top: 1196, opacity: 0.9 }}>
        <MithilaFish width={132} color={indigo} accent={ochre} flip />
      </div>
      <div style={{ position: 'absolute', left: '50%', top: 1204, transform: 'translateX(-50%)' }}>
        <MithilaLotus size={86} petal={red} accent={ochre} />
      </div>
    </InvitationCanvas>
  )
}
