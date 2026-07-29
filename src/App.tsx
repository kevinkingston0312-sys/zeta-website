import { useState, useEffect } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Home from '@/pages/Home';
import Services from '@/pages/Services';
import Contact from '@/pages/Contact';
import Query from '@/pages/Query';
import type { PageId } from '@/lib/constants';

function App() {
  const [page, setPage] = useState<PageId>('home');

  const navigate = (next: PageId) => {
    setPage(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    document.title = 'Zeta Industrial Solutions | Industrial Automation in Trichy';
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Header current={page} onNavigate={navigate} />
      <main>
        {page === 'home' && <Home onNavigate={navigate} />}
        {page === 'services' && <Services onNavigate={navigate} />}
        {page === 'contact' && <Contact onNavigate={navigate} />}
        {page === 'query' && <Query onNavigate={navigate} />}
      </main>
      <Footer onNavigate={navigate} />
    </div>
  );
}

export default App;
