import { useState } from 'react'
import { go } from '../router'
import { initialState, setVisit } from '../state/visit'
import type { DemoApplication } from './demoApplication'
import './demo-application.css'

export default function DemoApplicationPanel({ applications, onClear }: {
  applications: DemoApplication[]
  onClear: () => void
}) {
  const [selection, setSelection] = useState<DemoApplication | null>(null)
  const [applied, setApplied] = useState<DemoApplication | null>(null)
  const selected = selection !== null && applications.includes(selection) ? selection : null
  const application = selected ?? applications.at(-1)

  function applyApplication() {
    if (!selected) return
    const { schedule, elderName, services } = selected
    setVisit({
      elderName,
      dateText: schedule.date,
      timeText: schedule.time,
      placeText: schedule.place,
      service: services.join(', '),
      status: 'booked',
      lastCheckedAt: Date.now(),
      queueNumber: initialState.queueNumber,
      nowServing: initialState.nowServing,
      peopleAhead: initialState.peopleAhead,
      avgMinutesPerPerson: initialState.avgMinutesPerPerson,
      broughtItems: { ...initialState.broughtItems },
      helpRequestedAt: null,
      shareChoice: null,
    })
    setApplied(selected)
    go('g6')
  }

  function clearApplications() {
    setSelection(null)
    setApplied(null)
    onClear()
  }

  return (
    <aside className="demo application-db" aria-labelledby="application-db-title">
      <h2 id="application-db-title">임시 신청 DB</h2>
      <small>이 브라우저 탭에 완료한 신청을 저장합니다. 시연용 정보를 입력해 주세요.</small>
      <button className="application-db-clear" type="button" onClick={clearApplications}
        disabled={applications.length === 0}>모두 삭제</button>
      {application ? (
        <>
          <fieldset className="application-db-list">
            <legend>저장된 신청 {applications.length}건</legend>
            {applications.map((entry, index) => (
              <label className="application-db-record" key={index}>
                <input type="radio" name="demo-application" checked={entry === selected}
                  onChange={() => setSelection(entry)} />
                <span>
                  <strong>{entry.elderName}</strong><br />
                  {entry.schedule.date} · {entry.schedule.place}
                </span>
              </label>
            )).reverse()}
          </fieldset>
          <dl>
            <div><dt>일정</dt><dd>{application.schedule.date} · {application.schedule.time}</dd></div>
            <div><dt>신청 서비스</dt><dd>{application.services.join(', ')}</dd></div>
            <div>
              <dt>안내 수신</dt>
              <dd>{application.useGuardianPhone ? '보호자' : '어르신'} · {application.channel}<br />{application.phone}</dd>
            </div>
            {application.note && <div><dt>현장 참고사항</dt><dd>{application.note}</dd></div>}
            <div><dt>개인정보 수집·이용</dt><dd>동의</dd></div>
            <div><dt>신청 완료 시각</dt><dd>{new Date(application.submittedAt).toLocaleString('ko-KR')}</dd></div>
          </dl>
          <button type="button" onClick={applyApplication} disabled={!selected}>선택한 신청을 G6에 적용</button>
          {applied === application && <p role="status">{application.elderName}님의 신청을 G6에 적용했어요.</p>}
        </>
      ) : <p role="status">아직 저장된 신청이 없어요. G2에서 신청을 시작해 G5까지 완료해 주세요.</p>}
    </aside>
  )
}
