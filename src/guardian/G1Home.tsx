// G1 — guardian home: "다가오는 방문".
// Reads the shared visit state (useVisit). Shows only what the state really knows:
//  - six visit steps (same six statuses as G6), current step explained in words
//  - last status record time (lastCheckedAt)
//  - whether the elder has opened the guidance is NOT known by the prototype, so it says so.
// Buttons that would need a real service (resend, change schedule) show a demo notice.
import { go } from '../router'
import { formatClock, STATUS_LABEL, STATUS_ORDER, useVisit, type VisitStatus } from '../state/visit'
import './g1.css'

const STEP_TEXT: Record<VisitStatus, string> = {
  booked: '예약이 확인되었어요. 방문 당일 현장에서 접수가 기록되면 다음 단계로 바뀝니다.',
  checked_in: '현장에서 접수가 기록되었어요. 대기 정보는 방문 현황에서 볼 수 있어요.',
  waiting: '대기 중이에요. 대기 인원과 예상 시간은 방문 현황에서 볼 수 있어요.',
  called: '호출되었어요. 이제 이용 장소로 이동할 차례예요.',
  in_service: '서비스를 이용하는 중이에요.',
  done: '방문이 끝났어요. 이용 내용은 방문 후 확인에서 볼 수 있어요.',
}

export default function G1Home() {
  const v = useVisit()
  const current = STATUS_ORDER.indexOf(v.status)

  return (
    <main className="g1">
      <header className="g1-header"><strong>해피버스데이</strong></header>

      <div className="g1-body">
        <h1>{v.guardianName}님, 안녕하세요</h1>

        <button className="g1-apply" type="button" onClick={() => go('g2')}>
          <span>+ 방문 신청하기</span>
          <small>부모님 대신 신청할 수 있어요</small>
        </button>

        <section className="g1-card" aria-labelledby="g1-visit-title">
          <h2 id="g1-visit-title">{v.status === 'done' ? '최근 방문' : '방문 정보'}</h2>
          <p className="g1-who"><strong>{v.elderName}님</strong> · {v.service}</p>
          <p className="g1-when">{v.dateText} {v.timeText}</p>
          <p className="g1-place">{v.placeText}</p>

          <ol className="g1-steps" aria-label="방문 진행 6단계">
            {STATUS_ORDER.map((status, i) => (
              <li key={status}
                className={i < current ? 'done' : i === current ? 'current' : ''}
                aria-current={i === current ? 'step' : undefined}>
                <span className="g1-dot" aria-hidden="true">{i < current ? '✓' : i + 1}</span>
                <span className="g1-step-label">{STATUS_LABEL[status]}</span>
              </li>
            ))}
          </ol>

          <p className="g1-now" aria-live="polite">
            <strong>지금 단계: {STATUS_LABEL[v.status]}</strong><br />{STEP_TEXT[v.status]}
          </p>

          <div className="g1-actions">
            <button type="button" onClick={() => alert('데모: 안내 다시 보내기는 연동 전입니다.')}>안내 다시 보내기</button>
            <button type="button" onClick={() => alert('데모: 일정 변경은 연동 전입니다.')}>일정 변경</button>
          </div>
        </section>

        <section aria-labelledby="g1-news-title">
          <h2 id="g1-news-title">최근 소식</h2>
          <ul className="g1-news">
            <li>
              <span className="g1-mark" aria-hidden="true">✓</span>
              <span><strong>{STATUS_LABEL[v.status]} 상태로 기록되었어요</strong><br />
                <small>{formatClock(v.lastCheckedAt)} 확인</small></span>
            </li>
            <li>
              <span className="g1-mark unknown" aria-hidden="true">–</span>
              <span><strong>안내 확인 여부는 아직 알 수 없어요</strong><br />
                <small>어르신이 안내를 열어 보았는지는 이 시연에서 확인할 수 없어요.</small></span>
            </li>
          </ul>
        </section>

        <p className="g1-demo">시연 화면입니다. 이름·일정·상태는 예시 데이터이고, 실제 발송과 접수는 연동 전입니다.</p>
      </div>

      <nav className="g1-nav" aria-label="보호자 메뉴">
        <a href="#/g1" aria-current="page">홈</a>
        <a href="#/g6">방문 현황</a>
        <a href="#/g7">방문 후 확인</a>
      </nav>
    </main>
  )
}
