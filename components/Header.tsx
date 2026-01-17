
import React from 'react';

interface HeaderProps {
  currentPage: string;
  onNavigate: (page: any) => void;
  PageEnum: any;
}

const Header: React.FC<HeaderProps> = ({ currentPage, onNavigate, PageEnum }) => {
  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md shadow-sm border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div 
            className="flex items-center cursor-pointer" 
            onClick={() => onNavigate(PageEnum.HOME)}
          >
            <div className="w-10 h-10 bg-blue-900 flex items-center justify-center rounded-lg mr-3">
              <span className="text-white font-bold text-xl">L</span>
            </div>
            <span className="text-2xl font-bold text-slate-900 tracking-tight">
              Listing<span className="text-amber-800">Lift</span> AI
            </span>
          </div>

          <nav className="hidden md:flex space-x-8 items-center">
            <button
              onClick={() => onNavigate(PageEnum.HOME)}
              className={`${
                currentPage === PageEnum.HOME ? 'text-blue-900 font-semibold' : 'text-slate-600 hover:text-blue-900'
              } transition-colors`}
            >
              Home
            </button>
            <button
              onClick={() => onNavigate(PageEnum.SERVICES)}
              className={`${
                currentPage === PageEnum.SERVICES ? 'text-blue-900 font-semibold' : 'text-slate-600 hover:text-blue-900'
              } transition-colors`}
            >
              Services
            </button>
            <button
              onClick={() => onNavigate(PageEnum.CONTACT)}
              className={`${
                currentPage === PageEnum.CONTACT ? 'text-blue-900 font-semibold' : 'text-slate-600 hover:text-blue-900'
              } transition-colors`}
            >
              Contact
            </button>
            <button
              onClick={() => onNavigate(PageEnum.SERVICES)}
              className="bg-blue-900 text-white px-6 py-2.5 rounded-full font-medium hover:bg-blue-800 transition-all shadow-lg hover:shadow-blue-900/20"
            >
              Try Demo
            </button>
          </nav>

          <div className="md:hidden">
            {/* Mobile menu would go here - keeping it simple for MVP */}
            <button className="text-slate-600">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
