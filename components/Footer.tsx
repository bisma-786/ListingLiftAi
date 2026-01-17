
import React from 'react';

interface FooterProps {
  onNavigate: (page: any) => void;
  PageEnum: any;
}

const Footer: React.FC<FooterProps> = ({ onNavigate, PageEnum }) => {
  return (
    <footer className="bg-slate-900 text-slate-300 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center mb-4">
              <div className="w-8 h-8 bg-blue-700 flex items-center justify-center rounded-md mr-3">
                <span className="text-white font-bold text-lg">L</span>
              </div>
              <span className="text-xl font-bold text-white">ListingLift AI</span>
            </div>
            <p className="max-w-xs text-slate-400">
              The standard for professional real estate marketing. High-end AI image enhancement for the modern realtor.
            </p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4 uppercase tracking-wider text-sm">Product</h4>
            <ul className="space-y-2">
              <li><button onClick={() => onNavigate(PageEnum.HOME)} className="hover:text-white transition-colors">Overview</button></li>
              <li><button onClick={() => onNavigate(PageEnum.SERVICES)} className="hover:text-white transition-colors">AI Enhancer</button></li>
              <li><button onClick={() => onNavigate(PageEnum.SERVICES)} className="hover:text-white transition-colors">Virtual Staging</button></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4 uppercase tracking-wider text-sm">Company</h4>
            <ul className="space-y-2">
              <li><button onClick={() => onNavigate(PageEnum.CONTACT)} className="hover:text-white transition-colors">Contact</button></li>
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-slate-800 text-center text-sm text-slate-500">
          © {new Date().getFullYear()} ListingLift AI. All rights reserved. Demo purposes only.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
