// ---------------------------------------------------------------------------
// Navigation
// ---------------------------------------------------------------------------

export interface NavItem {
  label: string
  path: string
  icon: string // name / identifier — icon library wired up later
}

// ---------------------------------------------------------------------------
// Route params
// ---------------------------------------------------------------------------

export interface DayParams extends Record<string, string> {
  day: string // e.g. "12"
}
