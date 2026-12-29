import React, { useEffect, useState } from 'react';
import { Habitat } from './data/birds';
import { Navbar, PageRoute } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { SpeciesPage } from './pages/SpeciesPage';
import { QuizPage } from './pages/QuizPage';
import { AboutPage } from './pages/AboutPage';

function getInitialRoute(): PageRoute {
  const hash = window.location.hash.replace('#', '').toLowerCase();
  if (hash === 'species' || hash === 'quiz' || hash === 'about' || hash === 'home') {
    return hash;
  }
  return 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(getInitialRoute);
  const [selectedHabitat, setSelectedHabitat] = useState<Habitat | 'All'>('All');
  const [selectedBirdId, setSelectedBirdId] = useState<string | null>(null);

  useEffect(() => {
    const onHashChange = () => {
      setCurrentPage(getInitialRoute());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = (page: PageRoute) => {
    setCurrentPage(page);
    if (window.location.hash !== `#${page}`) {
      window.location.hash = page;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectHabitat = (habitat: Habitat) => {
    setSelectedHabitat(habitat);
    setSelectedBirdId(null);
    navigate('species');
  };

  const handleInspectBird = (birdId: string) => {
    setSelectedHabitat('All');
    setSelectedBirdId(birdId);
    navigate('species');
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar currentPage={currentPage} onNavigate={navigate} />

      <main className="flex-1">
        {currentPage === 'home' && (
          <HomePage
            onNavigate={navigate}
            onSelectHabitat={handleSelectHabitat}
            onInspectBird={handleInspectBird}
          />
        )}
        {currentPage === 'species' && (
          <SpeciesPage
            initialHabitat={selectedHabitat}
            onHabitatChange={setSelectedHabitat}
            selectedBirdId={selectedBirdId}
            onSelectBirdId={setSelectedBirdId}
          />
        )}
        {currentPage === 'quiz' && <QuizPage />}
        {currentPage === 'about' && <AboutPage />}
      </main>

      <Footer onNavigate={navigate} />
    </div>
  );
}
