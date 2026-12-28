export interface SectionMeta {
  tone: string
  no: string
  label: string
  full: string
}

export const SECTIONS: SectionMeta[] = [
  { tone: 'open', no: '', label: 'Introduction', full: 'Introduction' },
  { tone: 'stop0', no: '0', label: 'Found it', full: 'Stop 0 — Found it' },
  { tone: 'stop1', no: '1', label: 'Make it typeable', full: 'Stop 1 — Make it typeable' },
  { tone: 'stop2', no: '2', label: 'Make it searchable', full: 'Stop 2 — Make it searchable' },
  { tone: 'stop3', no: '3', label: 'Make it correct', full: 'Stop 3 — Make it correct' },
  { tone: 'stop4', no: '4', label: 'Make it live', full: 'Stop 4 — Make it live' },
  { tone: 'stop5', no: '5', label: 'Make it last', full: 'Stop 5 — Make it last' },
  { tone: 'close', no: '', label: 'Close', full: 'Close' },
]

export const TONE_COLORS: Record<string, string> = {
  open: '#b45127',
  stop0: '#b45127',
  stop1: '#a97416',
  stop2: '#1c6b72',
  stop3: '#6a4277',
  stop4: '#3f6b48',
  stop5: '#b45127',
  close: '#b45127',
}

export function toneColor(tone?: string): string {
  return TONE_COLORS[tone || 'open'] || TONE_COLORS.open
}

export function sectionIndex(tone?: string): number {
  const i = SECTIONS.findIndex(s => s.tone === tone)
  return i < 0 ? 0 : i
}
