import { useEffect, useMemo, useState } from 'react'
import StampCard from './components/StampCard'
import SummaryCards from './components/SummaryCards'
import AttendanceTable from './components/AttendanceTable'
import ReferencePanel from './components/ReferencePanel'
import {
  DOW_LABELS,
  STANDARD_DAILY_MIN,
  BASE_SALARY,
  ATTENDANCE_ALLOWANCE,
  OT_HOURLY_WAGE,
  computeWorked,
  floorToQuarterHour,
  getPeriodRange,
  eachDateInRange,
  dateKey,
  nowHHMM
} from './attendanceUtils'

const STORAGE_KEY = 'attendance-records'

function loadRecords() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : {}
  } catch {
    return {}
  }
}

export default function App() {
  const [records, setRecords] = useState(loadRecords)
  const [viewDate, setViewDate] = useState(new Date())
  const [now, setNow] = useState(new Date())
  const [allowanceOn, setAllowanceOn] = useState(true)

  // 保存
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(records))
  }, [records])

  // 時計の更新（20秒ごと）
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000 * 20)
    return () => clearInterval(id)
  }, [])

  const todayKey = dateKey(new Date())
  const todayRecord = records[todayKey]

  const handleClockIn = () => {
    const d = new Date()
    setRecords((prev) => ({
      ...prev,
      [todayKey]: { ...(prev[todayKey] || {}), in: nowHHMM(d) }
    }))
  }

  const handleClockOut = () => {
    const d = new Date()
    setRecords((prev) => ({
      ...prev,
      [todayKey]: { ...(prev[todayKey] || {}), out: nowHHMM(d) }
    }))
  }

  const handleChangeTime = (key, field, value) => {
    setRecords((prev) => {
      const next = { ...prev }
      const rec = { ...(next[key] || {}) }
      if (value) {
        rec[field] = value
      } else {
        delete rec[field]
      }
      if (!rec.in && !rec.out) {
        delete next[key]
      } else {
        next[key] = rec
      }
      return next
    })
  }

  const handleDelete = (key) => {
    setRecords((prev) => {
      const next = { ...prev }
      delete next[key]
      return next
    })
  }

  const { start: periodStart, end: periodEnd } = useMemo(
    () => getPeriodRange(viewDate),
    [viewDate]
  )

  const summary = useMemo(() => {
    let totalOtMin = 0

    for (const d of eachDateInRange(periodStart, periodEnd)) {
      const rec = records[dateKey(d)]
      if (!rec) continue
      const worked = computeWorked(rec.in, rec.out)
      if (worked === null) continue
      const ot = Math.max(0, worked - STANDARD_DAILY_MIN)
      totalOtMin += floorToQuarterHour(ot)
    }

    const otHours = totalOtMin / 60
    const otPay = Math.round(otHours * OT_HOURLY_WAGE)
    const salary = BASE_SALARY + (allowanceOn ? ATTENDANCE_ALLOWANCE : 0) + otPay

    return { otHours, otPay, salary }
  }, [records, periodStart, periodEnd, allowanceOn])

  const changeMonth = (delta) => {
    setViewDate((prev) => new Date(prev.getFullYear(), prev.getMonth() + delta, 1))
  }

  const todayLabelDate = new Date()
  const todayLabel = `${todayLabelDate.getFullYear()}年${todayLabelDate.getMonth() + 1}月${todayLabelDate.getDate()}日（${DOW_LABELS[todayLabelDate.getDay()]}）`

  return (
    <div className="wrap">
      <div className="masthead">
        <div className="title">勤怠管理</div>
        <div className="date">{todayLabel}</div>
      </div>

      <StampCard
        todayRecord={todayRecord}
        now={now}
        onClockIn={handleClockIn}
        onClockOut={handleClockOut}
      />

      <SummaryCards otHours={summary.otHours} otPay={summary.otPay} salary={summary.salary} />

      <div className="section-head">
        <h2>今月の記録</h2>
        <div className="month-nav">
          <button onClick={() => changeMonth(-1)}>‹</button>
          <span>
            {viewDate.getFullYear()}年{viewDate.getMonth() + 1}月度（
            {periodStart.getMonth() + 1}/{periodStart.getDate()}〜
            {periodEnd.getMonth() + 1}/{periodEnd.getDate()}）
          </span>
          <button onClick={() => changeMonth(1)}>›</button>
        </div>
      </div>

      <AttendanceTable
        periodStart={periodStart}
        periodEnd={periodEnd}
        records={records}
        onChangeTime={handleChangeTime}
        onDelete={handleDelete}
      />

      <div className="allowance-toggle">
        <input
          type="checkbox"
          id="allowanceCheck"
          checked={allowanceOn}
          onChange={(e) => setAllowanceOn(e.target.checked)}
        />
        <label htmlFor="allowanceCheck">今月は皆勤手当（¥5,000）の対象とする</label>
      </div>

      <ReferencePanel />
    </div>
  )
}
