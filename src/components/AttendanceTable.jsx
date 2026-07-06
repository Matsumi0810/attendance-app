import {
  DOW_LABELS,
  STANDARD_DAILY_MIN,
  computeWorked,
  floorToQuarterHour,
  eachDateInRange,
  dateKey,
  minutesToHM
} from '../attendanceUtils'

export default function AttendanceTable({ periodStart, periodEnd, records, onChangeTime, onDelete }) {
  const todayStr = dateKey(new Date())

  const rows = []
  for (const d of eachDateInRange(periodStart, periodEnd)) {
    const key = dateKey(d)
    const rec = records[key] || {}
    const worked = computeWorked(rec.in, rec.out)
    const ot = worked !== null ? floorToQuarterHour(Math.max(0, worked - STANDARD_DAILY_MIN)) : null
    const dow = d.getDay()
    const dowClass = dow === 0 ? 'dow-sun' : dow === 6 ? 'dow-sat' : ''

    rows.push(
      <tr key={key} className={key === todayStr ? 'today' : ''}>
        <td className={dowClass}>
          {d.getMonth() + 1}/{d.getDate()}（{DOW_LABELS[dow]}）
        </td>
        <td>
          <input
            type="time"
            value={rec.in || ''}
            onChange={(e) => onChangeTime(key, 'in', e.target.value)}
          />
        </td>
        <td>
          <input
            type="time"
            value={rec.out || ''}
            onChange={(e) => onChangeTime(key, 'out', e.target.value)}
          />
        </td>
        <td>{worked !== null ? minutesToHM(worked) : '－'}</td>
        <td className={`ot-cell ${ot > 0 ? 'has-ot' : ''}`}>
          {ot !== null ? (ot > 0 ? minutesToHM(ot) : '－') : '－'}
        </td>
        <td>
          {(rec.in || rec.out) && (
            <button className="del-btn" onClick={() => onDelete(key)}>
              削除
            </button>
          )}
        </td>
      </tr>
    )
  }

  return (
    <table>
      <thead>
        <tr>
          <th style={{ width: '34%' }}>日付</th>
          <th>出勤</th>
          <th>退勤</th>
          <th>実働</th>
          <th>残業</th>
          <th></th>
        </tr>
      </thead>
      <tbody>{rows}</tbody>
    </table>
  )
}
