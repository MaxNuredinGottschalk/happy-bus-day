import { useState } from 'react'
import { recipientPhone, type ApplicationDraft, type Schedule } from './application'

export default function G5ApplicationComplete({ draft, schedule, savedForDemo }: {
  draft: ApplicationDraft
  schedule: Schedule
  savedForDemo: boolean
}) {
  const [copyStatus, setCopyStatus] = useState('')
  const message = `[해피버스데이] ${draft.elderName.trim()}님, ${schedule.date} ${schedule.time} ${schedule.place} 방문 안내입니다. 안내 링크에서 일정과 준비물을 확인하세요.`
  const recipient = draft.useGuardianPhone ? '보호자' : '어르신'

  async function copyMessage() {
    try {
      await navigator.clipboard.writeText(message)
      setCopyStatus('안내 문구를 복사했어요.')
    } catch {
      setCopyStatus('복사할 수 없어요. 위 안내 문구를 직접 선택해 복사해 주세요.')
    }
  }

  return (
    <div className="application-body">
      <div>
        <h1 tabIndex={-1}>시연 신청이 완료되었어요</h1>
        <p className="application-muted">{savedForDemo
          ? '시연 신청을 임시 DB에 저장했어요. 데모 패널 옆에서 신청을 선택해 방문 현황에 적용할 수 있어요.'
          : '방문 일정과 받는 곳을 확인하고 안내 문구를 미리 볼 수 있어요.'}</p>
      </div>
      <div className="application-note">
        실제 신청 접수, 문자·카카오톡 발송, 개인 안내 링크·QR 발급은 연동 후 이용할 수 있어요.
      </div>
      <section className="application-preview" aria-labelledby="application-preview-title">
        <h2 id="application-preview-title">안내 메시지 미리보기</h2>
        <p className="application-muted">{recipient} 휴대전화 · {draft.channel}<br />{recipientPhone(draft)}</p>
        <p>{message}</p>
        <p className="application-muted">개인 안내 링크는 발급 후 여기에 표시됩니다.</p>
      </section>
      <button className="application-primary" type="button" onClick={copyMessage}>안내 문구 복사</button>
      {copyStatus && <p role="status">{copyStatus}</p>}
      <a className="application-secondary" href="#/g6">방문 현황 보기</a>
    </div>
  )
}
