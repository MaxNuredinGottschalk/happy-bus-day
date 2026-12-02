import { recipientPhone, type ApplicationDraft, type Schedule } from './application'

export default function G4ApplicationReview({ draft, schedule, agreed, onAgree, onEdit, onSubmit }: {
  draft: ApplicationDraft
  schedule: Schedule
  agreed: boolean
  onAgree: (value: boolean) => void
  onEdit: (step: 'g2' | 'g3') => void
  onSubmit: () => void
}) {
  return (
    <form className="application-body" onSubmit={event => { event.preventDefault(); onSubmit() }}>
      <div>
        <h1 tabIndex={-1}>신청 내용을 확인해 주세요</h1>
        <p className="application-muted">바꿀 내용이 있으면 수정 버튼을 눌러 주세요.</p>
      </div>
      <dl className="application-summary">
        <div>
          <dt>방문 일정</dt>
          <dd>{schedule.date} {schedule.time}<br />{schedule.place}</dd>
          <button type="button" aria-label="방문 일정 수정" onClick={() => onEdit('g2')}>수정</button>
        </div>
        <div>
          <dt>방문하실 어르신</dt>
          <dd>{draft.elderName.trim()}</dd>
          <button type="button" aria-label="어르신 정보 수정" onClick={() => onEdit('g3')}>수정</button>
        </div>
        <div>
          <dt>받을 서비스</dt>
          <dd>{draft.services.join(', ')}</dd>
          <button type="button" aria-label="서비스 선택 수정" onClick={() => onEdit('g3')}>수정</button>
        </div>
        <div>
          <dt>안내 링크 받는 곳</dt>
          <dd>{draft.useGuardianPhone ? '보호자' : '어르신'} 휴대전화 · {draft.channel}<br />{recipientPhone(draft)}</dd>
          <button type="button" aria-label="안내 받을 곳 수정" onClick={() => onEdit('g3')}>수정</button>
        </div>
        {draft.note.trim() && (
          <div>
            <dt>현장에서 알아야 할 점</dt>
            <dd>{draft.note.trim()}</dd>
            <button type="button" aria-label="현장 참고사항 수정" onClick={() => onEdit('g3')}>수정</button>
          </div>
        )}
      </dl>
      <p className="application-note">건강 결과와 사진을 공유하려면 어르신의 별도 동의가 필요해요.</p>
      <label className="application-check">
        <input type="checkbox" required checked={agreed} onChange={event => onAgree(event.target.checked)} />
        개인정보 수집·이용에 동의합니다.
      </label>
      <details>
        <summary>시연 화면의 개인정보 안내</summary>
        <p>시연 신청은 이 브라우저 탭의 임시 신청 목록에 저장됩니다. 시연에는 예시 정보를 사용해 주세요.</p>
      </details>
      <button className="application-primary" type="submit">신청하기</button>
    </form>
  )
}
