export default function SummaryCards({ otHours, otPay, salary }) {
  return (
    <div className="summary-grid">
      <div className="summary-card">
        <div className="label">今月の残業時間</div>
        <div className="value">
          {otHours.toFixed(1)}
          <small>時間</small>
        </div>
      </div>
      <div className="summary-card accent">
        <div className="label">残業代</div>
        <div className="value">¥{otPay.toLocaleString()}</div>
      </div>
      <div className="summary-card">
        <div className="label">今月の給与目安</div>
        <div className="value">¥{salary.toLocaleString()}</div>
      </div>
    </div>
  )
}
