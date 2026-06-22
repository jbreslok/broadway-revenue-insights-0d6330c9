import React from 'react';

const Introduction: React.FC = () => {
  return (
    <section id="introduction" className="py-20 md:py-28 px-6">
      <div className="container mx-auto max-w-5xl">
        {/* Hero */}
        <div className="text-center animate-hero-rise">
          <p className="editorial-kicker mb-6">
            A Deep Dive into Commercial Theatre
          </p>
          <h1 className="font-serif text-5xl sm:text-7xl md:text-8xl text-primary leading-[0.9] mb-8">
            The Economics of Broadway
          </h1>
          <div className="w-24 h-[2px] bg-accent mx-auto mb-8" />
          <p className="font-sans font-light italic text-xl md:text-2xl text-foreground/70 max-w-2xl mx-auto leading-relaxed">
            Analyzing the financial performance of hit shows and notable flops in the high-stakes world of New York theatre.
          </p>
        </div>

        {/* Editorial Intro */}
        <div className="max-w-4xl mx-auto mt-20">
          <div className="border-t border-b border-accent/50 py-12 flex flex-col md:flex-row gap-12">
            <div className="md:w-1/3">
              <h3 className="text-xs uppercase font-bold tracking-[0.22em] text-primary mb-4">
                Overview
              </h3>
              <p className="text-sm leading-relaxed text-foreground/75 italic font-light">
                This independent study explores the economic factors that contribute to Broadway shows' success or failure.
              </p>
            </div>
            <div className="md:w-2/3 text-lg leading-relaxed text-foreground space-y-6">
              <p>
                By analyzing weekly grosses, ticket prices, and theater capacity, we can identify patterns and draw conclusions about what makes a show financially viable.
              </p>
              <p>
                For this analysis, I've selected three critically acclaimed successes
                (<span className="font-medium">Hamilton</span>, <span className="font-medium">Wicked</span>, and
                {' '}<span className="font-medium text-primary">The Lion King</span>) and three notable commercial failures
                (<span className="font-medium">Spider-Man: Turn Off the Dark</span>,
                {' '}<span className="font-medium">King Kong</span>, and
                {' '}<span className="font-medium text-primary">The Capeman</span>).
              </p>
              <p className="text-base text-foreground/85">
                The interactive visualizations below present weekly gross revenue trends alongside key financial metrics, offering insights into the economic trajectories of these productions.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Introduction;
