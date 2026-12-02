import { isMobileNumber, type ApplicationDraft, type Schedule } from './application'

export default function G3ElderInfo({ draft, schedule, update, onNext }: {
  draft: ApplicationDraft
  schedule: Schedule
  update: (patch: Partial<ApplicationDraft>) => void
  onNext: () => void
}) {
  const [phoneTitle, phoneField] = draft.useGuardianPhone
    ? ['안내 링크를 받을 보호자 휴대전화', 'guardianPhone'] as const
    : ['안내 링크를 받을 어르신 휴대전화', 'elderPhone'] as const

  return (
    <form className="application-body" onSubmit={event => {
      event.preventDefault()
      const phoneInput = event.currentTarget.elements.namedItem('phone') as HTMLInputElement
      if (!isMobileNumber(phoneInput.value.trim())) {
        phoneInput.setCustomValidity('휴대전화 번호를 확인해 주세요.')
        phoneInput.reportValidity()
        return
      }
      onNext()
    }}>
      <h1 tabIndex={-1}>누구의 방문인가요?</h1>
      <label className="application-field">
        방문하실 어르신 성함
        <input required value={draft.elderName} onChange={event => update({ elderName: event.target.value })}
          onInput={event => event.currentTarget.setCustomValidity(
            event.currentTarget.value.trim() ? '' : '어르신 성함을 입력해 주세요.',
          )} />
      </label>
      <label className="application-field">
        {phoneTitle}
        <input key={phoneField} name="phone" type="tel" inputMode="tel" required
          placeholder="010-0000-0000" value={draft[phoneField]} onChange={event => {
            event.currentTarget.setCustomValidity('')
            update({ [phoneField]: event.currentTarget.value })
          }} />
      </label>
      <label className="application-check">
        <input type="checkbox" checked={draft.useGuardianPhone}
          onChange={event => update({ useGuardianPhone: event.target.checked })} />
        어르신 휴대전화가 없어요. 제 번호로 받을게요.
      </label>
      <fieldset>
        <legend>받고 싶은 서비스 (여러 개 선택)</legend>
        <div className="application-options">
          {schedule.services.map((service, index) => (
            <label className="application-option" key={service}>
              <input type="checkbox" checked={draft.services.includes(service)}
                required={index === 0 && draft.services.length === 0}
                onChange={event => {
                  const services = event.target.checked
                    ? [...draft.services, service]
                    : draft.services.filter(item => item !== service)
                  update({ services })
                }} />
              {service}
            </label>
          ))}
        </div>
      </fieldset>
      <label className="application-field">
        현장에서 알아야 할 점 <span className="application-muted">(선택)</span>
        <textarea rows={3} value={draft.note} onChange={event => update({ note: event.target.value })} />
      </label>
      <fieldset>
        <legend>안내 링크를 받는 방법</legend>
        <div className="application-options">
          {(['문자 메시지', '카카오톡'] as const).map(channel => (
            <label className="application-option" key={channel}>
              <input type="radio" name="channel" required checked={draft.channel === channel}
                onChange={() => update({ channel })} />
              {channel}
            </label>
          ))}
        </div>
      </fieldset>
      <button className="application-primary" type="submit">다음: 내용 확인</button>
    </form>
  )
}
