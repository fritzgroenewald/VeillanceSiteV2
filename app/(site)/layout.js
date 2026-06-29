import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CallbackWidget from '@/components/CallbackWidget';

export default function SiteLayout({ children }) {
  return (
    <>
      <Header />
      {children}
      <Footer />
      <CallbackWidget />
    </>
  );
}
