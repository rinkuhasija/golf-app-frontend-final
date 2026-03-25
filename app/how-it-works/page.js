import Link from 'next/link';

export const metadata = {
  title: 'How It Works — GolfCharity',
  description: 'Learn how GolfCharity combines golf scoring, monthly prize draws, and charitable giving in one platform.',
};

export default function HowItWorksPage() {
  return (
    <>
      <div className="page-header">
        <div className="container">
          <h1>How It Works</h1>
          <p>Everything you need to know about playing, winning, and giving back</p>
        </div>
      </div>

      <section className="section" style={{ paddingTop: '40px' }}>
        <div className="container">
          {/* Steps */}
          <div className="steps-grid" style={{ marginBottom: '80px' }}>
            {[
              { num: 1, title: 'Subscribe', desc: 'Choose from a monthly or yearly plan. A portion of your subscription goes to the prize pool, and a minimum of 10% supports your chosen charity.' },
              { num: 2, title: 'Enter Your Scores', desc: 'Log your last 5 Stableford golf scores (1–45). These scores act as your draw numbers. Only the latest 5 are kept — a new score replaces the oldest.' },
              { num: 3, title: 'Monthly Draw', desc: '5 winning numbers (1–45) are drawn each month. The draw can be random or algorithm-weighted based on player score patterns.' },
              { num: 4, title: 'Check Your Match', desc: 'Match 3, 4, or all 5 numbers to win! Prizes are split equally among winners in each tier. The 5-match jackpot rolls over if unclaimed.' },
            ].map((step) => (
              <div className="step-card" key={step.num}>
                <div className="step-number">{step.num}</div>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </div>
            ))}
          </div>

          {/* Prize Pool Breakdown */}
          <div className="section-header">
            <h2>Prize Pool Breakdown</h2>
            <p>Every subscriber contributes to the monthly prize pool, distributed across three match tiers</p>
          </div>

          <div className="prize-grid" style={{ marginBottom: '80px' }}>
            <div className="prize-tier" style={{ borderColor: 'rgba(245, 158, 11, 0.3)' }}>
              <h4>🏆 5-Number Match</h4>
              <div className="prize-pct" style={{ background: 'var(--gradient-amber)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>40%</div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginTop: '12px' }}>
                The jackpot! If no winner, the pool carries forward to next month, growing larger each time.
              </p>
            </div>
            <div className="prize-tier">
              <h4>🥈 4-Number Match</h4>
              <div className="prize-pct">35%</div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginTop: '12px' }}>
                Split equally among all 4-number winners. No rollover — prize is always distributed.
              </p>
            </div>
            <div className="prize-tier">
              <h4>🥉 3-Number Match</h4>
              <div className="prize-pct">25%</div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginTop: '12px' }}>
                The most common win tier. Split equally among all 3-number winners.
              </p>
            </div>
          </div>

          {/* Scoring Section */}
          <div className="section-header">
            <h2>Stableford Scoring</h2>
            <p>We use the Stableford scoring format — scores range from 1 to 45 points</p>
          </div>

          <div className="card-glass" style={{ maxWidth: '700px', margin: '0 auto 80px', padding: '36px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
              <div>
                <h4 style={{ color: 'var(--accent-primary)', marginBottom: '12px' }}>How It Works</h4>
                <ul style={{ listStyle: 'none', lineHeight: '2' }}>
                  <li>✅ Enter your last 5 golf scores</li>
                  <li>✅ Score range: 1 – 45 points</li>
                  <li>✅ Each score includes the date played</li>
                  <li>✅ Only latest 5 are kept</li>
                </ul>
              </div>
              <div>
                <h4 style={{ color: 'var(--accent-emerald)', marginBottom: '12px' }}>Draw Matching</h4>
                <ul style={{ listStyle: 'none', lineHeight: '2' }}>
                  <li>🎲 5 numbers drawn monthly (1–45)</li>
                  <li>🎯 Your scores = your draw numbers</li>
                  <li>🏆 Match 3+ numbers to win</li>
                  <li>💰 Jackpot rolls over if unclaimed</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Winner Verification */}
          <div className="section-header">
            <h2>Winner Verification</h2>
            <p>Fair play is our priority — all winners go through a simple verification</p>
          </div>

          <div className="steps-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)', marginBottom: '60px' }}>
            <div className="step-card">
              <div className="step-number" style={{ background: 'var(--gradient-emerald)' }}>1</div>
              <h3>Win Notification</h3>
              <p>You'll receive an email if your scores match the winning numbers.</p>
            </div>
            <div className="step-card">
              <div className="step-number" style={{ background: 'var(--gradient-amber)' }}>2</div>
              <h3>Upload Proof</h3>
              <p>Screenshot your scores from your golf platform as verification.</p>
            </div>
            <div className="step-card">
              <div className="step-number" style={{ background: 'var(--gradient-rose)' }}>3</div>
              <h3>Get Paid</h3>
              <p>Admin reviews and approves. Your prize is sent directly to you.</p>
            </div>
          </div>

          {/* CTA */}
          <div style={{ textAlign: 'center', padding: '40px 0' }}>
            <Link href="/auth/signup" className="btn btn-primary btn-lg" id="hiw-cta">
              Start Playing — Subscribe Now →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
