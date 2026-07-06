// 給与・残業計算の前提条件
export const STANDARD_DAILY_MIN = 7.5 * 60   // 所定労働 8:00-16:30 休憩60分 = 450分
export const BASE_SALARY = 190000            // 基本給
export const ATTENDANCE_ALLOWANCE = 5000      // 皆勤手当
export const MONTHLY_STD_HOURS = 165          // 月平均所定労働時間（年間休日101日ベース）
export const HOURLY_WAGE = BASE_SALARY / MONTHLY_STD_HOURS
export const OT_HOURLY_WAGE = HOURLY_WAGE * 1.25
export const BREAK_MIN = 60

export const DOW_LABELS = ['日', '月', '火', '水', '木', '金', '土']

export const pad = (n) => String(n).padStart(2, '0')

export const dateKey = (d) =>
  `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`

export const nowHHMM = (d) => `${pad(d.getHours())}:${pad(d.getMinutes())}`

export const timeToMinutes = (t) => {
  if (!t) return null
  const [h, m] = t.split(':').map(Number)
  return h * 60 + m
}

export const computeWorked = (inT, outT) => {
  const a = timeToMinutes(inT)
  const b = timeToMinutes(outT)
  if (a === null || b === null) return null
  let diff = b - a
  if (diff <= 0) return null
  diff -= BREAK_MIN
  return diff < 0 ? 0 : diff
}

// 残業時間の端数処理：15分単位、14分までは切り捨て
export const floorToQuarterHour = (min) => Math.floor(min / 15) * 15

export const minutesToHM = (min) => {
  const h = Math.floor(min / 60)
  const m = Math.round(min % 60)
  return `${h}時間${pad(m)}分`
}

// 給与締め期間：21日始まり〜翌月20日締め
// viewDate の月を「締め月」として扱う（例: 7月度 = 6/21〜7/20）
export const getPeriodRange = (viewDate) => {
  const y = viewDate.getFullYear()
  const m = viewDate.getMonth()
  const start = new Date(y, m - 1, 21)
  const end = new Date(y, m, 20)
  return { start, end }
}

export const eachDateInRange = (start, end) => {
  const dates = []
  const cur = new Date(start)
  while (cur <= end) {
    dates.push(new Date(cur))
    cur.setDate(cur.getDate() + 1)
  }
  return dates
}
