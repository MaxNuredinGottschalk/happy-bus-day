import type { ApplicationDraft, Schedule } from '../guardian/application'

export type DemoApplication = Pick<ApplicationDraft, 'elderName' | 'services' | 'note' | 'useGuardianPhone'> & {
  schedule: Schedule
  phone: string
  channel: Exclude<ApplicationDraft['channel'], ''>
  submittedAt: number
}

const STORAGE_KEY = 'hbd-demo-application-v1'

export function readDemoApplications(): DemoApplication[] {
  try {
    const stored = sessionStorage.getItem(STORAGE_KEY)
    if (!stored) return []
    const result: DemoApplication | DemoApplication[] | null = JSON.parse(stored)
    if (Array.isArray(result)) return result
    return result?.schedule ? [result] : []
  } catch {
    return []
  }
}

export function saveDemoApplications(applications: DemoApplication[]) {
  try {
    if (applications.length === 0) sessionStorage.removeItem(STORAGE_KEY)
    else sessionStorage.setItem(STORAGE_KEY, JSON.stringify(applications))
  } catch {
    // App state keeps the list available when browser storage is disabled.
  }
}
