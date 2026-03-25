import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="footer" id="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <h3>🏌️ GolfCharity</h3>
            <p>
              A subscription-driven platform combining golf performance tracking, 
              monthly prize draws, and charitable giving. Play with purpose.
            </p>
          </div>
          <div className="footer-col">
            <h4>Platform</h4>
            <ul>
              <li><Link href="/how-it-works">How It Works</Link></li>
              <li><Link href="/charities">Charities</Link></li>
              <li><Link href="/auth/signup">Subscribe</Link></li>
              <li><Link href="/dashboard">Dashboard</Link></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Support</h4>
            <ul>
              <li><Link href="#">FAQ</Link></li>
              <li><Link href="#">Contact Us</Link></li>
              <li><Link href="#">Privacy Policy</Link></li>
              <li><Link href="#">Terms of Service</Link></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Community</h4>
            <ul>
              <li><Link href="#">Featured Winners</Link></li>
              <li><Link href="#">Charity Partners</Link></li>
              <li><Link href="#">Blog</Link></li>
              <li><Link href="#">Newsletter</Link></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} GolfCharity. All rights reserved. Built with purpose.</p>
        </div>
      </div>
    </footer>
  );
}
