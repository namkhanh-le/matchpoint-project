
export default function Loading() {
  return (
    <main>
      <div className="detail-header">
        <span className="detail-label">Match centre</span>
        <h1>Loading match...</h1>
        <p>Please wait while we retrieve the match details.</p>
      </div>

      <div className="match-grid">
        <div className="stat-card">Loading teams...</div>
        <div className="stat-card">Loading score...</div>
      </div>
    </main>
  );
}
