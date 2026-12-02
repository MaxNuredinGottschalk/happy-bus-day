import { schedules, type Schedule } from './application'

export default function G2Schedule({ selected, onSelect, onNext }: {
  selected: Schedule | null
  onSelect: (schedule: Schedule) => void
  onNext: () => void
}) {
  return (
    <form className="application-body" onSubmit={event => { event.preventDefault(); onNext() }}>
      <div>
        <h1 tabIndex={-1}>방문 일정을 고르세요</h1>
        <p className="application-muted">어르신이 계신 마을 근처 일정이에요.</p>
      </div>
      <fieldset>
        <legend>방문 일정</legend>
        {schedules.map(schedule => (
          <label className="application-option application-schedule" key={schedule.id}>
            <input type="radio" name="schedule" required checked={selected?.id === schedule.id}
              onChange={() => onSelect(schedule)} />
            <span className="application-date">
              <small>11월</small><strong>{schedule.day}</strong><small>목요일</small>
            </span>
            <span><strong>{schedule.place}</strong><br />{schedule.time}<br />
              <small>{schedule.services.join(' · ')}</small>
            </span>
          </label>
        ))}
      </fieldset>
      <p className="application-note">남은 자리는 운영팀 확인 후 안내됩니다.</p>
      <button className="application-primary" type="submit">다음: 어르신 정보</button>
    </form>
  )
}
