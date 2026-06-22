import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="py-12 px-6 bg-[hsl(357_80%_10%)] text-background border-t-4 border-accent/60">
      <div className="container mx-auto max-w-4xl text-center">
        <h3 className="font-serif text-2xl md:text-3xl mb-2">
          Broadway <span className="text-accent">Economics</span>
        </h3>
        <div className="flex items-center justify-center gap-4 mb-6">
          <div className="h-px w-12 bg-accent/60" />
          <span className="text-[10px] uppercase tracking-[0.3em] opacity-70">Vol. I · {new Date().getFullYear()}</span>
          <div className="h-px w-12 bg-accent/60" />
        </div>
        <p className="text-sm opacity-80 mb-4 italic font-light">
          An independent research project on Broadway financial performance.
        </p>
        <p className="text-xs opacity-50 uppercase tracking-[0.2em]">
          &copy; {new Date().getFullYear()} Jake Breslow
        </p>
      </div>
    </footer>
  );
};

export default Footer;
