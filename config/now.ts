// Static "telemetry" shown under the hero and in the footer. Update by hand.

export interface TelemetryItem {
  label: string
  value: string
}

export const telemetry: TelemetryItem[] = [
  { label: 'Now', value: 'shipping Click iOS (Swift 6)' },
  { label: 'Research', value: 'multi-axis printing @ UbiComp' },
  { label: 'Base', value: 'Seattle 47.65°N' },
]

// One line about what you're open to (e.g. internships). Left empty until you write it;
// the contact section hides the line while it's empty.
export const availability = ''

// GitHub contributions per week (lightningbolts), 12 full weeks ending 2026-12-05,
// oldest first. Shown as a footer sparkline. Refresh by hand with:
// gh api graphql -f query='query{user(login:"lightningbolts"){contributionsCollection{contributionCalendar{weeks{firstDay contributionDays{contributionCount}}}}}}'
export const activity: number[] = [543, 503, 166, 155, 54, 17, 47, 173, 47, 318, 881, 590]
export const activityAsOf = '2026-12-05'
