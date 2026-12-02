import { useEffect, useRef, useState } from 'react'
import { go } from '../router'
import { useVisit } from '../state/visit'
import type { DemoApplication } from '../staff/demoApplication'
import { informationComplete, recipientPhone, schedules, type ApplicationDraft, type ApplicationStep, type Schedule } from './application'
import G2Schedule from './G2Schedule'
import G3ElderInfo from './G3ElderInfo'
import G4ApplicationReview from './G4ApplicationReview'
import G5ApplicationComplete from './G5ApplicationComplete'
import './application.css'

const stepNumber = { g2: 1, g3: 2, g4: 3, g5: 4 }
const previousStep: Record<ApplicationStep, ApplicationStep> = { g2: 'g4', g3: 'g2', g4: 'g3', g5: 'g4' }

export default function GuardianApplication({ path, previewRoot, onComplete }: {
  path: ApplicationStep
  previewRoot?: string
  onComplete: (application: DemoApplication) => void
}) {
  const visit = useVisit()
  const [draft, setDraft] = useState<ApplicationDraft>(() => ({
    schedule: previewRoot ? schedules[0] : null,
    elderName: previewRoot ? '김순자' : visit.elderName,
    elderPhone: previewRoot ? '010-0000-0000' : '',
    guardianPhone: '', useGuardianPhone: false,
    services: previewRoot ? schedules[0].services.slice() : [],
    note: '', channel: previewRoot ? '문자 메시지' : '',
  }))
  const [agreed, setAgreed] = useState(false)
  const [submitted, setSubmitted] = useState(previewRoot === 'demo/g5')
  const [editing, setEditing] = useState(false)
  const frame = useRef<HTMLElement>(null)

  let step = path
  if (step === 'g5' && !submitted) step = 'g4'
  if (step === 'g4' && !informationComplete(draft)) step = 'g3'
  if (!draft.schedule) step = 'g2'

  useEffect(() => {
    if (path !== step) window.location.replace('#/' + (previewRoot ? `${previewRoot}/${step}` : step))
  }, [path, step, previewRoot])

  useEffect(() => {
    frame.current?.querySelector('h1')?.focus({ preventScroll: true })
    window.scrollTo(0, 0)
  }, [step])

  function navigate(target: ApplicationStep) {
    go(previewRoot ? `${previewRoot}/${target}` : target)
  }

  function update(patch: Partial<ApplicationDraft>) {
    setDraft(current => ({ ...current, ...patch }))
    setAgreed(false)
    setSubmitted(false)
  }

  function selectSchedule(schedule: Schedule) {
    update({ schedule, services: draft.services.filter(service => schedule.services.includes(service)) })
  }

  function edit(target: 'g2' | 'g3') {
    setEditing(true)
    navigate(target)
  }

  function review() {
    if (!informationComplete(draft)) return
    setEditing(false)
    navigate('g4')
  }

  function submit() {
    if (!agreed || !draft.schedule || !draft.channel || !informationComplete(draft)) return
    if (!previewRoot && !submitted) {
      onComplete({
        elderName: draft.elderName.trim(),
        schedule: draft.schedule,
        services: [...draft.services],
        phone: recipientPhone(draft),
        useGuardianPhone: draft.useGuardianPhone,
        channel: draft.channel,
        note: draft.note.trim(),
        submittedAt: Date.now(),
      })
    }
    setSubmitted(true)
    navigate('g5')
  }

  return (
    <main className="application" ref={frame}>
      <header className="application-header">
        {step === 'g2' && !editing ? <a href="#/g6">‹ 방문 현황</a> : (
          <button type="button" onClick={() => {
            if (step === 'g2' && informationComplete(draft)) review()
            else navigate(previousStep[step])
          }}>‹ 이전</button>
        )}
        <strong>방문 신청</strong>
        <span aria-label={`4단계 중 ${stepNumber[step]}단계`}>{stepNumber[step]}/4</span>
      </header>
      {previewRoot && <p className="application-note">예시 데이터로 미리 보는 신청 화면입니다.</p>}
      {step === 'g2' && <G2Schedule selected={draft.schedule} onSelect={selectSchedule} onNext={() => {
        if (editing && informationComplete(draft)) review()
        else navigate('g3')
      }} />}
      {step === 'g3' && draft.schedule && (
        <G3ElderInfo draft={draft} schedule={draft.schedule} update={update} onNext={review} />
      )}
      {step === 'g4' && draft.schedule && (
        <G4ApplicationReview draft={draft} schedule={draft.schedule} agreed={agreed}
          onAgree={setAgreed} onEdit={edit} onSubmit={submit} />
      )}
      {step === 'g5' && draft.schedule && (
        <G5ApplicationComplete draft={draft} schedule={draft.schedule} savedForDemo={!previewRoot} />
      )}
    </main>
  )
}
