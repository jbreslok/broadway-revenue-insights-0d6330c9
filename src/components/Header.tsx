import React, { useState } from 'react';
import { X, Menu } from 'lucide-react';

const NAV = [
  { id: 'introduction', label: 'Introduction' },
  { id: 'visualizations', label: 'Show Data' },
  { id: 'economics', label: 'Economics' },
  { id: 'industry-perspective', label: 'Interview' },
  { id: 'case-study', label: 'Case Study' },
  { id: 'simulator', label: 'Simulator' },
  { id: 'works-cited', label: 'Works Cited' },
];


const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <header className="sticky top-0 z-50 border-b border-accent/30 bg-[hsl(357_80%_10%)] text-background">
      <nav className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between gap-8">
          <button
            onClick={() => scrollToSection('introduction')}
            className="font-serif text-2xl tracking-tight"
          >
            Broadway <span className="text-accent">Economics</span>
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-7 text-[11px] font-medium uppercase tracking-[0.22em] opacity-90">
            {NAV.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="border-b border-transparent pb-1 transition-colors duration-200 hover:text-accent hover:border-accent"
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 border-t border-accent/30 pt-3 space-y-1">
            {NAV.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="block w-full text-left py-2 text-xs uppercase tracking-[0.22em] hover:text-accent transition-colors"
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;
