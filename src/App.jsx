import { useEffect } from 'react'
import { useHashRoute } from './hooks/useHashRoute'
import { useInvitation } from './hooks/useInvitation'
import Home from './pages/Home'
import Designer from './pages/Designer'
import { DEFAULT_TEMPLATE_ID, getTemplate } from './data/templates'

const HOME_TITLE = "Vivah's Sandesh : Nepali Wedding Invitations"

export default function App() {
  const { route, openHome, openDesigner } = useHashRoute()
  const invitation = useInvitation('en')

  useEffect(() => {
    if (route.name === 'designer') {
      const template = getTemplate(route.templateId)
      document.title = `${template.name} · Vivah's Sandesh`
    } else {
      document.title = HOME_TITLE
    }
  }, [route])

  useEffect(() => {
    if (route.name === 'designer') window.scrollTo({ top: 0 })
  }, [route.name])

  if (route.name === 'designer') {
    return (
      <Designer
        templateId={route.templateId}
        invitation={invitation}
        onHome={() => openHome()}
        onTemplateChange={(nextId) => openDesigner(nextId, { replace: true })}
      />
    )
  }

  return (
    <Home
      onStart={() => openDesigner(DEFAULT_TEMPLATE_ID)}
      onOpenDesigner={(templateId) => openDesigner(templateId)}
      isDirty={invitation.isDirty}
    />
  )
}
