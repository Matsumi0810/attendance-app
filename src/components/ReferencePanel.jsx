import { BASE_SALARY, ATTENDANCE_ALLOWANCE, MONTHLY_STD_HOURS, HOURLY_WAGE, OT_HOURLY_WAGE } from '../attendanceUtils'

export default function ReferencePanel() {
  return (
    <details className="ref-panel">
      <summary>給与計算の前提条件</summary>
      <div className="ref-grid">
        <div>所定始業: <b>8:00</b></div>
        <div>所定終業: <b>16:30</b></div>
        <div>休憩: <b>60分</b></div>
        <div>1日所定労働: <b>7時間30分</b></div>
        <div>週所定労働時間: <b>38時間</b></div>
        <div>勤務日: <b>週5日（交代制）</b></div>
        <div>年間休日: <b>101日（交代制）</b></div>
        <div>月平均所定労働時間: <b>{MONTHLY_STD_HOURS}時間</b></div>
        <div>基本給: <b>¥{BASE_SALARY.toLocaleString()}</b></div>
        <div>皆勤手当: <b>¥{ATTENDANCE_ALLOWANCE.toLocaleString()}</b></div>
        <div>時給換算: <b>¥{Math.round(HOURLY_WAGE).toLocaleString()}</b></div>
        <div>残業単価(1.25倍): <b>¥{Math.round(OT_HOURLY_WAGE).toLocaleString()}</b></div>
      </div>
    </details>
  )
}
