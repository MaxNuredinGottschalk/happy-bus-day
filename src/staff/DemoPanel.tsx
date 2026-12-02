// DEMO ONLY — stands in for the staff/operator side (out of project scope).
// It answers "who updates the visit status?" for now: whoever presses these buttons.
// Remove or hide this once the team decides how status is really updated.
import { go, usePath } from '../router'
import { resetVisit, setStatus, setVisit, STATUS_LABEL, STATUS_ORDER, useVisit, formatClock } from '../state/visit'
import { ELDERLY_SCREENS } from '../elderly/ElderlyApp'

const guardianApplicationScreens = [
  { step: 'g2', label: 'G2 일정 선택', route: 'g2' },
  { step: 'g3', label: 'G3 어르신 정보', route: 'demo/g3' },
  { step: 'g4', label: 'G4 신청 확인', route: 'demo/g4' },
  { step: 'g5', label: 'G5 신청 완료', route: 'demo/g5' },
]

export default function DemoPanel() {
  const v = useVisit()
  const path = usePath() || 'e1'
  const currentScreen = path.split('/').at(-1)
  return (
    <aside className="demo">
      <h2>데모 직원 패널 (제품 화면 아님)</h2>
      <small>여기서 방문 상태를 바꾸면 어르신 화면이 따라 바뀝니다. 다른 탭에 열어 둔 화면도 같이 바뀝니다.</small>

      <div>
        <b>방문 상태 (직원이 기록)</b>
        <div className="row" style={{ marginTop: 6 }}>
          {STATUS_ORDER.map((s) => (
            <button key={s} className={v.status === s ? 'active' : ''} onClick={() => setStatus(s)}>{STATUS_LABEL[s]}</button>
          ))}
        </div>
        <small>마지막 확인: {formatClock(v.lastCheckedAt)}</small>
      </div>

      <div>
        <b>대기 숫자 (서로 별개의 값)</b>
        <div className="row" style={{ marginTop: 6 }}>
          <label>내 번호 <input type="number" value={v.queueNumber} onChange={(e) => setVisit({ queueNumber: +e.target.value })} /></label>
          <label>지금 진행 <input type="number" value={v.nowServing} onChange={(e) => setVisit({ nowServing: +e.target.value })} /></label>
          <label>내 앞 <input type="number" value={v.peopleAhead} onChange={(e) => setVisit({ peopleAhead: +e.target.value })} /></label>
        </div>
      </div>

      <div>
        <b>시간 추정 (운영 근거가 있을 때만)</b>
        <div className="row" style={{ marginTop: 6 }}>
          <button className={v.avgMinutesPerPerson !== null ? 'active' : ''} onClick={() => setVisit({ avgMinutesPerPerson: 5 })}>근거 있음 (1명당 5분)</button>
          <button className={v.avgMinutesPerPerson === null ? 'active' : ''} onClick={() => setVisit({ avgMinutesPerPerson: null })}>근거 없음 → 알 수 없음</button>
        </div>
      </div>

      <div>
        <b>화면 바로가기</b>
        <div className="row" style={{ marginTop: 6 }}>
          {ELDERLY_SCREENS.map((s) => (
            <button key={s} className={path === s ? 'active' : ''} onClick={() => go(s)}>{s.toUpperCase()}</button>
          ))}
	  <button className={path === 'g1' ? 'active' : ''} onClick={() => go('g1')}>G1 보호자 홈</button>
          {guardianApplicationScreens.map(({ step, label, route }) => (
            <button key={step} className={currentScreen === step ? 'active' : ''} onClick={() => go(route)}>{label}</button>
          ))}
          <button className={path === 'g6' ? 'active' : ''} onClick={() => go('g6')}>G6 보호자 현황</button>
          <button className={path === 'g7' ? 'active' : ''} onClick={() => go('g7')}>G7 방문 후 확인</button>
        </div>
      </div>

      <div>
        <b>어르신이 남긴 것</b>
        <div className="row" style={{ marginTop: 6, flexDirection: 'column', gap: 4 }}>
          <span className="badge">도움 요청: {v.helpRequestedAt ? formatClock(v.helpRequestedAt) + ' 직원 호출' : '없음'}</span>
          <span className="badge">공유 선택: {v.shareChoice ?? '선택 안 함 (= 공유 안 함)'}</span>
        </div>
        {v.helpRequestedAt && <button style={{ marginTop: 6 }} onClick={() => setVisit({ helpRequestedAt: null })}>도움 요청 처리 완료</button>}
      </div>

      <button onClick={() => { resetVisit(); go('e1') }}>처음 상태로 되돌리기</button>
    </aside>
  )
}
