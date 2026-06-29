import type { QualificationRules } from '../types/lead'

export type SettingsSectionKey = 'qualification' | 'sources' | 'notifications' | 'workspace'

export interface SaveSettingsPayload {
  section: SettingsSectionKey
  clientId: string
  data: unknown
}

/**
 * Placeholder save function.
 *
 * Later, this will POST to an n8n webhook (or your backend API) like:
 *
 *   await fetch('https://your-n8n-instance/webhook/save-settings', {
 *     method: 'POST',
 *     headers: { 'Content-Type': 'application/json' },
 *     body: JSON.stringify(payload),
 *   })
 *
 * For now, it just simulates a network delay and logs what WOULD be sent.
 */
export async function saveSettings(payload: SaveSettingsPayload): Promise<void> {
  console.log('[saveSettings] Would send to n8n:', payload)
  await new Promise((resolve) => setTimeout(resolve, 600))
}

export type { QualificationRules }