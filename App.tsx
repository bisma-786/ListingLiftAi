
import React, { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Services from './pages/Services';
import Contact from './pages/Contact';

enum Page {
  HOME = 'home',
  SERVICES = 'services',
  CONTACT = 'contact'
}

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>(Page.HOME);

  const navigateTo = (page: Page) => {
    setCurrentPage(page);
    window.scrollTo(0, 0);
  };

  const renderPage = () => {
    switch (currentPage) {
      case Page.HOME:
        return <Home onNavigateServices={() => navigateTo(Page.SERVICES)} />;
      case Page.SERVICES:
        return <Services />;
      case Page.CONTACT:
        return <Contact />;
      default:
        return <Home onNavigateServices={() => navigateTo(Page.SERVICES)} />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header 
        currentPage={currentPage} 
        onNavigate={navigateTo} 
        PageEnum={Page} 
      />
      <main className="flex-grow">
        {renderPage()}
      </main>
      <Footer onNavigate={navigateTo} PageEnum={Page} />
    </div>
  );
};

export default App;
