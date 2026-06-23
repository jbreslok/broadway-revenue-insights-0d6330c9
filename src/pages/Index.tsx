
import React from 'react';
import Header from '@/components/Header';
import Introduction from '@/components/Introduction';
import Visualizations from '@/components/Visualizations';
import Economics from '@/components/Economics';
import CaseStudy from '@/components/CaseStudy';
import Simulator from '@/components/Simulator';
import WorksCited from '@/components/WorksCited';
import Footer from '@/components/Footer';
import IndustryPerspective from '@/components/IndustryPerspective';

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        <Introduction />
        <Visualizations />
        <Economics />
        <IndustryPerspective />
        <CaseStudy />

        <Simulator />
        <WorksCited />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
