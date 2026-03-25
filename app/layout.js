import './globals.css';
import { AuthProvider } from '@/context/AuthContext';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'GolfCharity — Play With Purpose',
  description: 'A subscription-driven golf platform combining performance tracking, monthly prize draws, and charitable giving. Enter your scores, win prizes, and support charities.',
  keywords: 'golf, charity, subscription, prize draw, stableford, golf charity platform',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </AuthProvider>
      </body>
    </html>
  );
}
