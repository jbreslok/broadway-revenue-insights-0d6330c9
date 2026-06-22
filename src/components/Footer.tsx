
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="py-8 px-4 bg-broadway-primary text-white">
      <div className="container mx-auto text-center">
        <h3 className="text-lg md:text-xl font-medium mb-3">Economics of Broadway Study</h3>
        <p className="text-sm opacity-80 mb-5">
          An independent research project on Broadway financial performance
        </p>
        <p className="text-xs opacity-60">
          &copy; {new Date().getFullYear()} Jake Breslow. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
