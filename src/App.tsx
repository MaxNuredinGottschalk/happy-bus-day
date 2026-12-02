import { useEffect, useState } from 'react'
import ElderlyApp from './elderly/ElderlyApp'
import DemoPanel from './staff/DemoPanel'
import DemoApplicationPanel from './staff/DemoApplicationPanel'
import { readDemoApplications, saveDemoApplications, type DemoApplication } from './staff/demoApplication'
import G6VisitStatus from './guardian/G6VisitStatus'
import G7PostVisit from './guardian/G7PostVisit'
import G1Home from './guardian/G1Home'
import GuardianApplication from './guardian/GuardianApplication'
import { isApplicationStep } from './guardian/application'
import { usePath } from './router'

export default function App() {
  const path = usePath()
  const [savedApplications, setSavedApplications] = useState(readDemoApplications)

  useEffect(() => {
    saveDemoApplications(savedApplications)
  }, [savedApplications])
  const previewRoute = path.match(/^(demo\/g[345])(?:\/(g[2-5]))?$/)
  const previewRoot = previewRoute?.[1]
  const applicationStep = previewRoot ? previewRoute?.[2] ?? previewRoot.slice(5) : path
  let screen = <ElderlyApp />
  if (isApplicationStep(applicationStep)) {
    screen = (
      <GuardianApplication key={previewRoot ?? 'application'} path={applicationStep}
        previewRoot={previewRoot} onComplete={storeApplication} />
    )
  }
  if (path === 'g6') screen = <G6VisitStatus />
  if (path === 'g7') screen = <G7PostVisit />
  if (path === 'g1') screen = <G1Home />

  function storeApplication(application: DemoApplication) {
    setSavedApplications(current => [...current, application])
  }

  return (
    <div className="stage">
      {screen}
      <DemoPanel />
      <DemoApplicationPanel applications={savedApplications} onClear={() => setSavedApplications([])} />
    </div>
  )
}
