import React from 'react';

const WorksCited: React.FC = () => {
  const citations = [
    '"A Monetary Autopsy of Spider-Man: Turn off the Dark." Vulture, 24 Nov. 2013, www.vulture.com/2013/11/spider-man-leaves-behind-broadways-biggest-bill.html.',
    'A, Maggie. "Broadway Datasets." Kaggle.com, 2025, www.kaggle.com/datasets/maggieakarn/broadway-datasets. Accessed 29 May 2025.',
    '"Broadway\'s Spider-Man: Turn off the Dark Will Have Lost Nearly $60 Million by Closing Date." Playbill, 2014, playbill.com/article/broadways-spider-man-turn-off-the-dark-will-have-lost-nearly-60-million-by-closing-date-com-211971.',
    'Davenport, Ken. "3 Reasons Why Lion King Made a Billion Bucks. - Ken Davenport." Ken Davenport -, 22 Oct. 2013, kendavenport.com/3-reasons-why-lion-king-made-a-billion-bucks/.',
    '---. "Broadway Investing 101 Masterclass Replay." Kendavenport.co, 2025, kendavenport.co/broadwayinvestingwebinar-march2025-replay. Accessed 29 May 2025.',
    'Dent, Mark. "The Economics of Broadway Shows." Thehustle.co, 29 June 2023, thehustle.co/the-economics-of-broadway-shows.',
    'Glassman, Jake. Understanding the Economics of Theater. Interview by Jake Breslow, 11 Mar. 2025.',
    'Holt, BJ. The General Manager\'s Role on Broadway. Interview by Jake Breslow, 2026.',
    'Lynch, David. Understanding the Economics of Theater. Interview by Jake Breslow, 17 Mar. 2025.',

    'Riedel, Michael. "How the Lion King Became a $9 Billion Broadway Smash." Vanity Fair, 16 Oct. 2020, www.vanityfair.com/hollywood/2020/10/how-the-lion-king-became-a-dollar9-billion-broadway-smash.',
    'Schick, Stefan. "The Basics of Investing on Broadway | Loeb & Loeb LLP." Www.loeb.com, Dec. 2023, www.loeb.com/en/insights/publications/2023/12/the-basics-of-investing-on-broadway.',
    '"Spider-Man Turn off the Dark Tony Awards Wins and Nominations." Broadwayworld.com, 2025, www.broadwayworld.com/tonyawardsshowinfo.php?showname=Spider-Man+Turn+Off+The+Dark.',
    '"Spiderman on Broadway Store." Spidermanonbroadwaystore.com, 2015, www.spidermanonbroadwaystore.com/.',
    'The Broadway League. "Grosses - Broadway in NYC | the Broadway League." Www.broadwayleague.com, www.broadwayleague.com/research/grosses-broadway-nyc/.',
    '"The Lion King Tony Awards Info." Www.broadwayworld.com, www.broadwayworld.com/tonyawardsshowinfo.php?showname=The%20Lion%20King.',
    '"The Spider-Man Chronicles: A Guide to a Year\'s Worth of Legal Action at Spider-Man Turn off the Dark." Playbill, 2025, playbill.com/article/the-spider-man-chronicles-a-guide-to-a-years-worth-of-legal-action-at-spider-man-turn-off-the-dark-com-194645.',
  ];

  return (
    <section id="works-cited" className="py-20 md:py-28 px-6 bg-muted/40">
      <div className="container mx-auto max-w-4xl">
        <p className="editorial-kicker text-center mb-4">Bibliography</p>
        <h2 className="section-heading">Works Cited</h2>

        <ol className="mt-12 border-t border-accent/40">
          {citations.map((citation, index) => (
            <li
              key={index}
              className="grid grid-cols-[2.5rem_1fr] gap-4 py-5 border-b border-accent/30"
            >
              <span className="font-serif text-primary text-lg leading-tight">
                {String(index + 1).padStart(2, '0')}
              </span>
              <p className="text-sm text-foreground/85 leading-relaxed">
                {citation}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default WorksCited;
