import InvitationCanvas from '../components/canvas/InvitationCanvas'
import { BotanicalSprig, LotusLine } from '../components/ornaments/Botanical'
import { formatDate, formatPhone, formatTime, fitNameSize } from '../utils/format'
import { getInviteCopy } from '../utils/localization'

const burgundy = '#6E1524'
const ivory = '#FBF7F0'
const gold = '#B98A56'
const muted = '#8B7168'

const label = {
  fontFamily: "'Noto Sans Devanagari', system-ui, sans-serif",
  fontSize: 10.5,
  letterSpacing: '.26em',
  textTransform: 'uppercase',
  fontWeight: 600,
}

export default function ModernTemplate({ data, language = 'en' }) {
  const copy = getInviteCopy(language)
  const groomSize = fitNameSize(data.groomName, 91, 26)
  const brideSize = fitNameSize(data.brideName, 91, 26)
  const nameFont = "'Cormorant Garamond', 'Noto Serif Devanagari', serif"

  return (
    <InvitationCanvas style={{ background: ivory, color: burgundy }} creditColor="#7A5B4A">
      {/* editorial rail */}
      <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 22, background: burgundy }} />
      <div style={{ position: 'absolute', left: 22, top: 0, bottom: 0, width: 1, background: 'rgba(110,21,36,.18)' }} />

      {/* fine botanical layers */}
      <div style={{ position: 'absolute', right: 726, top: 110, opacity: 0.22 }}>
        <BotanicalSprig width={250} height={360} color={burgundy} opacity={1} />
      </div>
      <div style={{ position: 'absolute', right: 34, top: 768, opacity: 0.26 }}>
        <BotanicalSprig width={250} height={360} color={gold} opacity={1} mirrored />
      </div>

      {/* masthead */}
      <p style={{ ...label, position: 'absolute', left: 86, top: 62, color: burgundy }}>{copy.together}</p>
      <p style={{ ...label, position: 'absolute', right: 70, top: 62, textAlign: 'right', color: muted }}>
        {copy.invitation}
      </p>
      <div style={{ position: 'absolute', left: 86, right: 70, top: 92, height: 1, background: 'rgba(110,21,36,.22)' }} />

      {/* monogram / date medallion */}
      <div
        style={{
          position: 'absolute',
          right: 78,
          top: 122,
          width: 276,
          height: 276,
          border: '1px solid rgba(110,21,36,.32)',
          borderRadius: '50%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
        }}
      >
        <div style={{ position: 'absolute', inset: 10, border: '1px solid rgba(185,138,86,.45)', borderRadius: '50%' }} />
        <LotusLine size={80} color={gold} opacity={0.8} />
        <p style={{ ...label, fontSize: 9, letterSpacing: '.3em', color: gold, marginTop: 12 }}>{copy.saveTheDate}</p>
        <p
          style={{
            fontFamily: nameFont,
            fontSize: 27,
            lineHeight: 1.25,
            marginTop: 4,
            maxWidth: 200,
            color: burgundy,
          }}
        >
          {formatDate(data.weddingDate, language)}
        </p>
      </div>

      {/* oversized names */}
      <div
        style={{
          position: 'absolute',
          left: 86,
          top: 140,
          width: 650,
          fontFamily: nameFont,
          fontSize: groomSize,
          lineHeight: 0.98,
          fontWeight: 500,
          letterSpacing: '-.03em',
          color: burgundy,
          overflowWrap: 'anywhere',
        }}
      >
        {data.groomName}
      </div>
      <div
        style={{
          position: 'absolute',
          left: 96,
          top: 246,
          display: 'flex',
          alignItems: 'center',
          gap: 16,
        }}
      >
        <span className="script" style={{ fontSize: 51, lineHeight: 1, color: gold, transform: 'translateY(-6px)' }}>
          &amp;
        </span>
        <span style={{ width: 72, height: 1, background: 'rgba(110,21,36,.24)' }} />
      </div>
      <div
        style={{
          position: 'absolute',
          left: 226,
          top: 300,
          width: 590,
          fontFamily: nameFont,
          fontSize: brideSize,
          lineHeight: 0.98,
          fontWeight: 500,
          letterSpacing: '-.03em',
          color: burgundy,
          overflowWrap: 'anywhere',
        }}
      >
        {data.brideName}
      </div>

      <div style={{ position: 'absolute', left: 86, top: 434, width: 610 }}>
        <p style={{ ...label, fontSize: 9.5, color: muted }}>{copy.together}</p>
        <p className="devanagari" style={{ marginTop: 6, fontSize: 15, lineHeight: 1.5, color: muted }}>
          {data.groomParents}
        </p>
        <p className="devanagari" style={{ fontSize: 15, lineHeight: 1.5, color: muted }}>
          {data.brideParents}
        </p>
      </div>

      <div
        style={{
          position: 'absolute',
          left: 86,
          right: 86,
          top: 534,
          display: 'grid',
          gridTemplateColumns: '1.2fr 1fr',
          gap: 28,
          paddingTop: 16,
          borderTop: '1px solid rgba(110,21,36,.16)',
        }}
      >
        <p
          className="devanagari"
          style={{
            fontSize: 19,
            lineHeight: 1.6,
            color: '#5F4943',
            display: '-webkit-box',
            WebkitLineClamp: 3,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}
        >
          {data.invitationMessage}
        </p>
        <div style={{ borderLeft: '1px solid rgba(110,21,36,.14)', paddingLeft: 26 }}>
          <p style={{ ...label, fontSize: 9, color: gold }}>{copy.time}</p>
          <p className="devanagari" style={{ fontSize: 18, lineHeight: 1.4, marginTop: 4, color: burgundy }}>
            {formatTime(data.weddingTime, language)}
          </p>
          <p style={{ ...label, fontSize: 9, color: gold, marginTop: 12 }}>{copy.procession}</p>
          <p className="devanagari" style={{ fontSize: 16, lineHeight: 1.4, marginTop: 4, color: muted }}>
            {formatTime(data.processionTime, language)}
          </p>
        </div>
      </div>

      {/* quote + rule */}
      <div style={{ position: 'absolute', left: 86, right: 86, top: 742, display: 'flex', alignItems: 'center', gap: 18 }}>
        <span style={{ flex: 1, height: 1, background: 'rgba(110,21,36,.18)' }} />
        <p
          className="script"
          style={{ fontSize: 30, lineHeight: 1, color: gold, whiteSpace: 'nowrap' }}
        >
          {language === 'ne' ? 'स्नेहका साथ' : 'with love'}
        </p>
        <span style={{ flex: 1, height: 1, background: 'rgba(110,21,36,.18)' }} />
      </div>

      {/* deep burgundy details panel */}
      <div style={{ position: 'absolute', left: 44, right: 44, top: 802, bottom: 46, background: burgundy }}>
        <div style={{ position: 'absolute', inset: 12, border: '1px solid rgba(250,244,233,.22)' }} />
        <div style={{ position: 'absolute', left: 28, top: -1, width: 80, height: 3, background: gold }} />

        <div style={{ position: 'absolute', left: 44, right: 44, top: 38, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <p style={{ ...label, fontSize: 9, letterSpacing: '.3em', color: gold }}>{copy.wedding}</p>
          <p className="devanagari" style={{ fontSize: 13, letterSpacing: '.14em', color: 'rgba(250,244,233,.6)' }}>
            {copy.shubhVivah}
          </p>
        </div>

        <div
          style={{
            position: 'absolute',
            left: 44,
            right: 44,
            top: 78,
            bottom: 92,
            display: 'grid',
            gridTemplateColumns: '1.05fr 1px 1.2fr 1px 0.95fr',
            gap: 30,
          }}
        >
          <div>
            <p style={{ ...label, fontSize: 8.5, color: 'rgba(250,244,233,.5)' }}>{copy.date}</p>
            <p className="devanagari" style={{ fontSize: 21, lineHeight: 1.4, marginTop: 4, color: '#F8F0E3', fontWeight: 600 }}>
              {formatDate(data.weddingDate, language, { withWeekday: true })}
            </p>
            <p className="devanagari" style={{ fontSize: 17, lineHeight: 1.4, marginTop: 4, color: 'rgba(250,244,233,.72)' }}>
              {formatTime(data.weddingTime, language)}
            </p>
            <p style={{ ...label, fontSize: 8.5, color: gold, marginTop: 20 }}>{copy.venue}</p>
            <p className="devanagari" style={{ fontSize: 18, lineHeight: 1.45, marginTop: 3, color: '#F8F0E3' }}>
              {data.weddingVenue}
            </p>
          </div>
          <span style={{ background: 'rgba(250,244,233,.16)' }} />
          <div>
            <p style={{ ...label, fontSize: 8.5, color: 'rgba(250,244,233,.5)' }}>{copy.reception}</p>
            <p className="devanagari" style={{ fontSize: 21, lineHeight: 1.4, marginTop: 4, color: '#F8F0E3', fontWeight: 600 }}>
              {formatDate(data.receptionDate, language, { withWeekday: true })}
            </p>
            <p className="devanagari" style={{ fontSize: 17, lineHeight: 1.4, marginTop: 4, color: 'rgba(250,244,233,.72)' }}>
              {formatTime(data.receptionTime, language)}
            </p>
            <p style={{ ...label, fontSize: 8.5, color: gold, marginTop: 20 }}>{copy.venue}</p>
            <p className="devanagari" style={{ fontSize: 18, lineHeight: 1.45, marginTop: 3, color: '#F8F0E3' }}>
              {data.receptionVenue}
            </p>
          </div>
          <span style={{ background: 'rgba(250,244,233,.16)' }} />
          <div>
            <p style={{ ...label, fontSize: 8.5, color: 'rgba(250,244,233,.5)' }}>{copy.host}</p>
            <p className="devanagari" style={{ fontSize: 19, lineHeight: 1.45, marginTop: 4, color: '#F8F0E3' }}>
              {data.hostName}
            </p>
            <p style={{ ...label, fontSize: 8.5, color: gold, marginTop: 20 }}>{copy.contact}</p>
            <p className="devanagari" style={{ fontSize: 17, lineHeight: 1.45, marginTop: 3, color: 'rgba(250,244,233,.78)' }}>
              {formatPhone(data.contactNumber, language)}
            </p>
          </div>
        </div>

        <div style={{ position: 'absolute', left: 44, right: 44, bottom: 26, display: 'flex', alignItems: 'center', gap: 14 }}>
          <span style={{ width: 42, height: 1, background: gold, opacity: 0.7 }} />
          <p className="script" style={{ fontSize: 26, lineHeight: 1, color: gold }}>
            {copy.join}
          </p>
          <span style={{ flex: 1, height: 1, background: 'rgba(250,244,233,.14)' }} />
        </div>
      </div>
    </InvitationCanvas>
  )
}
