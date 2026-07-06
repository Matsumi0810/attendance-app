import { nowHHMM } from '../attendanceUtils'

export default function StampCard({ todayRecord, now, onClockIn, onClockOut }) {
  const hasIn = !!todayRecord?.in
  const hasOut = !!todayRecord?.out

  let status = '未出勤'
  if (hasIn && hasOut) status = '退勤済み'
  else if (hasIn) status = '勤務中'

  return (
    <div className="stamp-card">
      <div className={`stamp-dial ${hasIn && !hasOut ? 'working' : ''}`}>
        <div className="clock-text">{nowHHMM(now)}</div>
        <div className="status-text">{status}</div>
      </div>
      <div className="stamp-body">
        <div className="stamp-row">
          <button className="stamp-btn in" disabled={hasIn} onClick={onClockIn}>
            出勤打刻
          </button>
          <button className="stamp-btn out" disabled={!hasIn || hasOut} onClick={onClockOut}>
            退勤打刻
          </button>
        </div>
        <div className="stamp-note">
          本日の記録: 出勤 {todayRecord?.in || '--:--'} ／ 退勤 {todayRecord?.out || '--:--'}
        </div>
      </div>
    </div>
  )
}
