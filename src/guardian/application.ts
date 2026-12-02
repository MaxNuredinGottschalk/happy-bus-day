export const schedules = [
  {
    id: 'dalbit', day: 5, date: '11월 5일(목)', time: '오전 10시 ~ 낮 12시',
    place: '달빛마을 회관 앞', services: ['건강 상담', '돌봄 상담'],
  },
  {
    id: 'gaon', day: 12, date: '11월 12일(목)', time: '오후 2시 ~ 4시',
    place: '가온마을 경로당 앞', services: ['복지·민원 상담', '금융 사기 예방'],
  },
  {
    id: 'saesol', day: 19, date: '11월 19일(목)', time: '오전 10시 ~ 낮 12시',
    place: '새솔마을 버스정류장 앞', services: ['건강 상담'],
  },
]

export type Schedule = (typeof schedules)[number]
export type ApplicationStep = 'g2' | 'g3' | 'g4' | 'g5'

export function isApplicationStep(path: string): path is ApplicationStep {
  return path === 'g2' || path === 'g3' || path === 'g4' || path === 'g5'
}

export interface ApplicationDraft {
  schedule: Schedule | null
  elderName: string
  elderPhone: string
  guardianPhone: string
  useGuardianPhone: boolean
  services: string[]
  note: string
  channel: '문자 메시지' | '카카오톡' | ''
}

export function recipientPhone(draft: ApplicationDraft) {
  return (draft.useGuardianPhone ? draft.guardianPhone : draft.elderPhone).trim()
}

export function informationComplete(draft: ApplicationDraft) {
  return Boolean(draft.elderName.trim() && isMobileNumber(recipientPhone(draft))
    && draft.services.length && draft.channel)
}

export function isMobileNumber(value: string) {
  return /^01[016789]\d{7,8}$/.test(value.replace(/[\s-]/g, ''))
}
