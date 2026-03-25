'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { charitiesAPI, drawsAPI } from '@/lib/api';

export default function HomePage() {
  const [charities, setCharities] = useState([]);
  const [latestDraw, setLatestDraw] = useState(null);

  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    try {
      const [charityRes, drawRes] = await Promise.allSettled([
        charitiesAPI.getAll('featured=true'),
        drawsAPI.getLatest(),
      ]);
      if (charityRes.status === 'fulfilled') setCharities(charityRes.value.charities?.slice(0, 3) || []);
      if (drawRes.status === 'fulfilled') setLatestDraw(drawRes.value.draw);
    } catch (err) {
      // Data loads gracefully — page works without API
    }
  }

  return (
    <>
      {/* ====== HERO ====== */}
      <section className="hero" id="hero-section">
        <div className="hero-orb hero-orb-1"></div>
        <div className="hero-orb hero-orb-2"></div>
        <div className="container">
          <div className="hero-content">
            <div className="hero-badge">✨ Play Golf. Win Prizes. Change Lives.</div>
            <h1>
              Your Scores Could<br />
              <span className="gradient-text">Change Everything</span>
            </h1>
            <p>
              Subscribe, enter your golf scores, and you're automatically in the monthly
              prize draw — all while supporting a charity close to your heart.
            </p>
            <div className="hero-actions">
              <Link href="/auth/signup" className="btn btn-primary btn-lg" id="hero-cta">
                Subscribe Now →
              </Link>
              <Link href="/how-it-works" className="btn btn-secondary btn-lg" id="hero-learn">
                How It Works
              </Link>
            </div>
          </div>
        </div>
        <div className="hero-visual"></div>
      </section>

      {/* ====== HOW IT WORKS ====== */}
      <section className="section" id="how-it-works" style={{ background: 'var(--bg-secondary)' }}>
        <div className="container">
          <div className="section-header">
            <h2>How It Works</h2>
            <p>Four simple steps to play with purpose and win amazing prizes</p>
          </div>
          <div className="steps-grid">
            {[
              { num: 1, title: 'Subscribe', desc: 'Choose a monthly or yearly plan and select a charity to support with your subscription.' },
              { num: 2, title: 'Enter Scores', desc: 'Log your latest 5 Stableford golf scores. They become your draw numbers automatically.' },
              { num: 3, title: 'Monthly Draw', desc: 'Every month, 5 winning numbers are drawn. Match 3, 4, or all 5 to win from the prize pool.' },
              { num: 4, title: 'Win & Give', desc: 'Winners get their share of the prize pool, and your chosen charity benefits every month.' },
            ].map((step) => (
              <div className="step-card" key={step.num}>
                <div className="step-number">{step.num}</div>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ====== PRIZE POOL ====== */}
      <section className="section" id="prize-section">
        <div className="container">
          <div className="section-header">
            <h2>Prize Pool Distribution</h2>
            <p>Every subscription contributes to the monthly prize pool, split across three tiers</p>
          </div>
          
          {/* Latest Draw Numbers */}
          {latestDraw && (
            <div style={{ textAlign: 'center', marginBottom: '60px' }}>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '16px', fontSize: '0.9rem' }}>
                Latest Winning Numbers
              </p>
              <div className="draw-numbers">
                {latestDraw.winning_numbers?.map((num, i) => (
                  <div className="draw-ball" key={i}>{num}</div>
                ))}
              </div>
            </div>
          )}

          <div className="prize-grid">
            <div className="prize-tier">
              <h4>5-Number Match</h4>
              <div className="prize-pct">40%</div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginTop: '8px' }}>
                Jackpot — rolls over if unclaimed
              </p>
            </div>
            <div className="prize-tier">
              <h4>4-Number Match</h4>
              <div className="prize-pct">35%</div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginTop: '8px' }}>
                Split equally among winners
              </p>
            </div>
            <div className="prize-tier">
              <h4>3-Number Match</h4>
              <div className="prize-pct">25%</div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginTop: '8px' }}>
                Split equally among winners
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ====== FEATURED CHARITIES ====== */}
      <section className="section" id="charities-section" style={{ background: 'var(--bg-secondary)' }}>
        <div className="container">
          <div className="section-header">
            <h2>Featured Charities</h2>
            <p>A portion of every subscription goes directly to a charity you choose</p>
          </div>
          <div className="charity-grid">
            {charities.length > 0 ? charities.map((charity) => (
              <div className="charity-card" key={charity.id}>
                <img
                  src={charity.image_url || 'https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=600'}
                  alt={charity.name}
                  className="charity-card-image"
                />
                <div className="charity-card-body">
                  <h3>{charity.name}</h3>
                  <p>{charity.description?.slice(0, 120)}...</p>
                </div>
              </div>
            )) : (
              <>
                {[
                  { name: 'Golf for Good Foundation', desc: 'Bringing the joy of golf to underprivileged communities worldwide.', img: 'https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=600' },
                  { name: 'Green Fairways Trust', desc: 'Dedicated to environmental sustainability in golf through eco-friendly programs.', img: 'https://images.unsplash.com/photo-1535131749006-b7f58c99034b?w=600' },
                  { name: 'Veterans on the Green', desc: 'Using golf as therapy for military veterans with weekly sessions and events.', img: 'https://images.unsplash.com/photo-1632505693739-af79eb74651e?w=600' },
                ].map((c, i) => (
                  <div className="charity-card" key={i}>
                    <img src={c.img} alt={c.name} className="charity-card-image" />
                    <div className="charity-card-body">
                      <h3>{c.name}</h3>
                      <p>{c.desc}</p>
                    </div>
                  </div>
                ))}
              </>
            )}
          </div>
          <div style={{ textAlign: 'center', marginTop: '40px' }}>
            <Link href="/charities" className="btn btn-secondary">
              View All Charities →
            </Link>
          </div>
        </div>
      </section>

      {/* ====== CTA ====== */}
      <section className="section" id="cta-section">
        <div className="container" style={{ textAlign: 'center' }}>
          <div className="section-header">
            <h2>Ready to Play With Purpose?</h2>
            <p>Join thousands of golfers who are winning prizes and making a difference</p>
          </div>
          <Link href="/auth/signup" className="btn btn-primary btn-lg" id="bottom-cta">
            Get Started — Subscribe Now →
          </Link>
        </div>
      </section>
    </>
  );
}
