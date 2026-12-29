import React, { useEffect, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Trees, Waves, Sun, Building2 } from 'lucide-react';
import {
  BIRDS,
  FUN_FACTS,
  HABITAT_GUIDES,
  HERO_IMAGE,
  Habitat,
} from '../data/birds';
import { BirdMedia, FeatherMotif, LeafSprig } from '../components/FieldGuideArt';
import { PageRoute } from '../components/Navbar';

interface HomePageProps {
  onNavigate: (page: PageRoute) => void;
  onSelectHabitat: (habitat: Habitat) => void;
  onInspectBird: (birdId: string) => void;
}

const HABITAT_ICONS: Record<Habitat, React.ReactNode> = {
  Wetlands: <Waves className="w-5 h-5" />,
  Forests: <Trees className="w-5 h-5" />,
  Grasslands: <Sun className="w-5 h-5" />,
  'Urban Areas': <Building2 className="w-5 h-5" />,
};

export function HomePage({ onNavigate, onSelectHabitat, onInspectBird }: HomePageProps) {
  const [factIndex, setFactIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const featuredBirds = BIRDS.filter((b) => b.featured);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setFactIndex((prev) => (prev + 1) % FUN_FACTS.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [paused]);

  const currentFact = FUN_FACTS[factIndex];

  const handlePrevFact = () => {
    setPaused(true);
    setFactIndex((prev) => (prev - 1 + FUN_FACTS.length) % FUN_FACTS.length);
  };

  const handleNextFact = () => {
    setPaused(true);
    setFactIndex((prev) => (prev + 1) % FUN_FACTS.length);
  };

  return (
    <div className="max-w-6xl mx-auto px-5 sm:px-8">
      {/* Hero Section */}
      <section className="pt-10 sm:pt-14 pb-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
        <div className="lg:col-span-5 flex flex-col justify-center">
          <p className="text-xs font-mono tracking-wider text-[#2a5b40] mb-3">
            Student Nature Field Guide · Class 6 Edition
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold leading-[1.08] tracking-tight text-[#1e2b22]">
            Discover the Birds of Telangana
          </h1>
          <p className="mt-5 text-base sm:text-[17px] leading-relaxed text-[#4b5a4f] max-w-prose">
            From the shimmering blue wings of the Indian Roller over calm village lakes to the
            sweet summer song of the Asian Koel in mango trees, Telangana is alive with colourful
            birds waiting to be noticed.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('species')}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-[#fcfaf4] bg-[#2a5b40] hover:bg-[#204832] rounded-md transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2a5b40] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f6f2e8]"
            >
              Explore All 8 Birds
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('quiz')}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-[#1b6b93] hover:text-[#13506f] border border-[#1b6b93]/35 hover:border-[#1b6b93] rounded-md transition-colors whitespace-nowrap cursor-pointer"
            >
              Start the Quiz
            </button>
          </div>
        </div>

        <figure className="lg:col-span-7 flex flex-col">
          <div className="relative flex-1 min-h-[260px] sm:min-h-[340px] lg:min-h-[400px] overflow-hidden rounded-lg border border-[#d5ccba] bg-[#e9e3d5]">
            <img
              src={HERO_IMAGE}
              alt="Indian Roller (Pala Pitta) spreading its turquoise and cobalt blue wings beside a calm Telangana lake"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center lg:h-full"
            />
            <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/75 via-black/30 to-transparent pointer-events-none" />
            <figcaption className="absolute bottom-4 left-5 right-5 flex flex-wrap items-end justify-between gap-2 text-[#fcfaf4]">
              <div>
                <p className="font-display text-lg font-medium leading-tight">
                  Indian Roller · Pala Pitta
                </p>
                <p className="text-xs text-[#fcfaf4]/85 mt-0.5">
                  Official State Bird of Telangana
                </p>
              </div>
              <span className="font-mono text-xs text-[#fcfaf4]/85 tabular-nums">
                Plate 01
              </span>
            </figcaption>
          </div>
        </figure>
      </section>

      {/* Field Summary Strip */}
      <section
        className="border-y border-[#d5ccba] py-6 grid grid-cols-2 md:grid-cols-4 gap-6"
        aria-label="Guide overview"
      >
        <div>
          <p className="font-display text-2xl sm:text-3xl font-semibold text-[#1e2b22] tabular-nums">
            8
          </p>
          <p className="text-xs sm:text-sm text-[#4b5a4f] mt-0.5">Local bird profiles to explore</p>
        </div>
        <div>
          <p className="font-display text-2xl sm:text-3xl font-semibold text-[#1b6b93] tabular-nums">
            4
          </p>
          <p className="text-xs sm:text-sm text-[#4b5a4f] mt-0.5">Telangana habitats covered</p>
        </div>
        <div>
          <p className="font-display text-2xl sm:text-3xl font-semibold text-[#2a5b40] tabular-nums">
            10
          </p>
          <p className="text-xs sm:text-sm text-[#4b5a4f] mt-0.5">Fun quiz questions</p>
        </div>
        <div>
          <p className="font-display text-2xl sm:text-3xl font-semibold text-[#a86416] tabular-nums">
            Class 6
          </p>
          <p className="text-xs sm:text-sm text-[#4b5a4f] mt-0.5">Clear, easy-to-present facts</p>
        </div>
      </section>

      {/* Short Introduction to Bird Diversity */}
      <section className="py-14 grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        <div className="md:col-span-4">
          <LeafSprig className="w-24 h-7 mb-2" />
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#1e2b22]">
            Why Telangana Is Rich in Birds
          </h2>
        </div>
        <div className="md:col-span-8 space-y-4 text-[#344238] text-[16px] leading-relaxed max-w-prose">
          <p>
            Telangana sits on the sunny Deccan Plateau, where rocky granite hills meet shady
            forests, green farm fields, and hundreds of calm lakes called{' '}
            <em className="font-display text-[#1e2b22]">cheruvulu</em>. Because every bird needs a
            different kind of home and food, this mix of land and water welcomes more than 350
            species of birds throughout the year.
          </p>
          <p>
            Some birds stay in our neighbourhood trees all year—like the cheeky Rose-ringed
            Parakeet and fearless Black Drongo—while tall waterbirds like Painted Storks gather in
            shallow wetlands to fish and raise their chicks.
          </p>
        </div>
      </section>

      <div className="leaf-border-rule" aria-hidden="true" />

      {/* Featured Bird Cards */}
      <section className="py-14">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-mono text-[#1b6b93] tracking-wider mb-1">
              Featured Field Plates
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#1e2b22]">
              Meet Our Star Birds
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('species')}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1b6b93] hover:text-[#13506f] transition-colors cursor-pointer self-start sm:self-auto"
          >
            View all 8 species
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredBirds.map((bird) => (
            <button
              key={bird.id}
              type="button"
              onClick={() => onInspectBird(bird.id)}
              className="group field-guide-card rounded-lg overflow-hidden text-left flex flex-col cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1b6b93]"
            >
              <BirdMedia bird={bird} aspectClass="aspect-[4/3]" />
              <div className="p-4 flex flex-col flex-1">
                <p className="text-xs text-[#4b5a4f]">
                  Plate {bird.plateNumber}
                  <span className="mx-1.5" aria-hidden="true">
                    ·
                  </span>
                  {bird.primaryHabitat}
                </p>
                <h3 className="font-display text-lg font-semibold text-[#1e2b22] mt-1 group-hover:text-[#1b6b93] transition-colors">
                  {bird.commonName}
                </h3>
                <p className="text-xs italic text-[#4b5a4f] mt-0.5">{bird.teluguName}</p>
                <p className="text-sm text-[#344238] leading-snug mt-2.5 line-clamp-2">
                  {bird.food}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Explore Habitats */}
      <section className="py-12 px-6 sm:px-9 rounded-xl bg-[#e5ece0]/75 border border-[#ccd7c5]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-mono text-[#2a5b40] tracking-wider mb-1">
              Where Birds Live
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#1e2b22]">
              Explore Telangana’s Habitats
            </h2>
          </div>
          <p className="text-sm text-[#4b5a4f] max-w-sm">
            Pick a habitat below to jump straight to the birds that live there.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {HABITAT_GUIDES.map((habitat) => (
            <button
              key={habitat.id}
              type="button"
              onClick={() => onSelectHabitat(habitat.id)}
              className="group field-guide-card rounded-lg p-5 text-left flex flex-col cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2a5b40]"
            >
              <div
                className="w-10 h-10 rounded-md flex items-center justify-center mb-4 text-[#fcfaf4]"
                style={{ backgroundColor: habitat.accentColor }}
              >
                {HABITAT_ICONS[habitat.id]}
              </div>
              <h3 className="font-display text-lg font-semibold text-[#1e2b22] group-hover:text-[#1b6b93] transition-colors">
                {habitat.title}
              </h3>
              <p className="text-sm text-[#4b5a4f] leading-relaxed mt-2 flex-1">
                {habitat.summary}
              </p>
              <p className="text-xs text-[#2a5b40] font-medium mt-4 pt-3 border-t border-[#e2dac8] flex items-center justify-between">
                <span>See birds</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </p>
            </button>
          ))}
        </div>
      </section>

      {/* Animated Interesting Bird Facts */}
      <section className="py-16">
        <div
          className="rounded-xl border border-[#d5ccba] bg-[#fcfaf4] px-6 sm:px-10 py-8 sm:py-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="md:col-span-4 flex flex-col justify-between">
            <div className="flex items-center gap-2.5 text-[#a86416] mb-3">
              <FeatherMotif className="w-6 h-6" />
              <span className="text-xs font-mono tracking-wider">Field Notebook Fact</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#1e2b22]">
              Did You Know?
            </h2>
            <p className="text-sm text-[#4b5a4f] mt-2 tabular-nums">
              Fact {factIndex + 1} of {FUN_FACTS.length}
            </p>

            <div className="flex items-center gap-2 mt-5">
              <button
                type="button"
                onClick={handlePrevFact}
                className="w-10 h-10 rounded-md border border-[#d5ccba] flex items-center justify-center text-[#1e2b22] hover:bg-[#efe9dc] transition-colors cursor-pointer"
                aria-label="Previous bird fact"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNextFact}
                className="w-10 h-10 rounded-md border border-[#d5ccba] flex items-center justify-center text-[#1e2b22] hover:bg-[#efe9dc] transition-colors cursor-pointer"
                aria-label="Next bird fact"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="md:col-span-8 md:pl-8 md:border-l border-[#d5ccba] min-h-[140px] flex flex-col justify-center">
            <div key={factIndex} className="fact-fade-in">
              <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#1b6b93]">
                {currentFact.title}
              </h3>
              <p className="text-base sm:text-[17px] leading-relaxed text-[#344238] mt-3 max-w-prose">
                {currentFact.text}
              </p>
              <p className="text-xs font-mono text-[#4b5a4f] mt-4">
                Featured bird: {currentFact.birdRef}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
