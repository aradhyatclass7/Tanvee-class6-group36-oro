import React from 'react';
import { PageRoute } from './Navbar';
import { FeatherMotif } from './FieldGuideArt';

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="mt-20 border-t border-[#d5ccba] bg-[#efe9dc]/80">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <FeatherMotif className="w-8 h-8 text-[#2a5b40] shrink-0" />
          <div>
            <p className="font-display text-lg font-semibold text-[#1e2b22]">
              Birds of Telangana
            </p>
            <p className="text-xs text-[#4b5a4f]">
              A Class 6 Student Nature Field Guide · Wetlands, Forests, Grasslands &amp; Urban Parks
            </p>
          </div>
        </div>

        <nav className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#4b5a4f]" aria-label="Footer navigation">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="hover:text-[#1b6b93] transition-colors cursor-pointer"
          >
            Home
          </button>
          <button
            type="button"
            onClick={() => onNavigate('species')}
            className="hover:text-[#1b6b93] transition-colors cursor-pointer"
          >
            Species
          </button>
          <button
            type="button"
            onClick={() => onNavigate('quiz')}
            className="hover:text-[#1b6b93] transition-colors cursor-pointer"
          >
            Quiz
          </button>
          <button
            type="button"
            onClick={() => onNavigate('about')}
            className="hover:text-[#1b6b93] transition-colors cursor-pointer"
          >
            About
          </button>
        </nav>
      </div>
    </footer>
  );
}
