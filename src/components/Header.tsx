
import React, { useState } from 'react';
import { Separator } from '@/components/ui/separator';
import { X, Menu } from 'lucide-react';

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
    <header className="bg-broadway-primary text-white shadow-lg sticky top-0 z-50">
      <nav className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <h1 className="text-xl md:text-2xl font-bold">Economics of Broadway</h1>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-6">
            <button 
              onClick={() => scrollToSection('introduction')}
              className="hover:text-broadway-accent transition-colors duration-200"
            >
              Introduction
            </button>
            <button 
              onClick={() => scrollToSection('visualizations')}
              className="hover:text-broadway-accent transition-colors duration-200"
            >
              Show Data
            </button>
            <button 
              onClick={() => scrollToSection('economics')}
              className="hover:text-broadway-accent transition-colors duration-200"
            >
              Economics of Broadway
            </button>
            <button 
              onClick={() => scrollToSection('case-study')}
              className="hover:text-broadway-accent transition-colors duration-200"
            >
              Case Study
            </button>
            <button 
              onClick={() => scrollToSection('simulator')}
              className="hover:text-broadway-accent transition-colors duration-200"
            >
              Simulator
            </button>
            <button 
              onClick={() => scrollToSection('works-cited')}
              className="hover:text-broadway-accent transition-colors duration-200"
            >
              Works Cited
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 space-y-2">
            <button 
              onClick={() => scrollToSection('introduction')}
              className="block w-full text-left py-2 hover:text-broadway-accent transition-colors duration-200"
            >
              Introduction
            </button>
            <button 
              onClick={() => scrollToSection('visualizations')}
              className="block w-full text-left py-2 hover:text-broadway-accent transition-colors duration-200"
            >
              Show Data
            </button>
            <button 
              onClick={() => scrollToSection('economics')}
              className="block w-full text-left py-2 hover:text-broadway-accent transition-colors duration-200"
            >
              Economics of Broadway
            </button>
            <button 
              onClick={() => scrollToSection('case-study')}
              className="block w-full text-left py-2 hover:text-broadway-accent transition-colors duration-200"
            >
              Case Study
            </button>
            <button 
              onClick={() => scrollToSection('simulator')}
              className="block w-full text-left py-2 hover:text-broadway-accent transition-colors duration-200"
            >
              Simulator
            </button>
            <button 
              onClick={() => scrollToSection('works-cited')}
              className="block w-full text-left py-2 hover:text-broadway-accent transition-colors duration-200"
            >
              Works Cited
            </button>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;
