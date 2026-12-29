import React, { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Search, X } from 'lucide-react';
import { BIRDS, BirdSpecies, HABITATS, Habitat } from '../data/birds';
import { BirdMedia, LeafSprig } from '../components/FieldGuideArt';

interface SpeciesPageProps {
  initialHabitat: Habitat | 'All';
  onHabitatChange: (habitat: Habitat | 'All') => void;
  selectedBirdId: string | null;
  onSelectBirdId: (id: string | null) => void;
}

export function SpeciesPage({
  initialHabitat,
  onHabitatChange,
  selectedBirdId,
  onSelectBirdId,
}: SpeciesPageProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredBirds = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return BIRDS.filter((bird) => {
      const matchesHabitat =
        initialHabitat === 'All' || bird.habitats.includes(initialHabitat);
      if (!matchesHabitat) return false;
      if (!q) return true;
      return (
        bird.commonName.toLowerCase().includes(q) ||
        bird.teluguName.toLowerCase().includes(q) ||
        bird.scientificName.toLowerCase().includes(q) ||
        bird.food.toLowerCase().includes(q) ||
        bird.fact.toLowerCase().includes(q) ||
        bird.habitats.some((h) => h.toLowerCase().includes(q))
      );
    });
  }, [initialHabitat, searchQuery]);

  const activeBird: BirdSpecies | undefined = selectedBirdId
    ? BIRDS.find((b) => b.id === selectedBirdId)
    : undefined;

  const activeBirdIdx = activeBird ? BIRDS.findIndex((b) => b.id === activeBird.id) : -1;

  const handleModalStep = (delta: number) => {
    if (activeBirdIdx === -1) return;
    const nextIdx = (activeBirdIdx + delta + BIRDS.length) % BIRDS.length;
    onSelectBirdId(BIRDS[nextIdx].id);
  };

  return (
    <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-10 sm:pt-14 pb-8">
      {/* Page Heading */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <p className="text-xs font-mono text-[#2a5b40] tracking-wider mb-1">
            Illustrated Field Directory
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#1e2b22]">
            Birds Found in Telangana
          </h1>
          <p className="text-base text-[#4b5a4f] mt-2 max-w-2xl">
            Filter by habitat or search by name, food, or Telugu word. Tap any card to open its
            full field-guide plate.
          </p>
        </div>
        <LeafSprig className="hidden md:block w-28 h-8 shrink-0" />
      </div>

      {/* Filter & Search Toolbar */}
      <div className="bg-[#efe9dc]/85 border border-[#d5ccba] rounded-lg p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8">
        {/* Habitat Filter Buttons */}
        <div
          className="flex flex-wrap items-center gap-1.5"
          role="group"
          aria-label="Filter birds by habitat"
        >
          {(['All', ...HABITATS] as const).map((habitat) => {
            const active = initialHabitat === habitat;
            const label = habitat === 'All' ? 'All Habitats' : habitat;
            return (
              <button
                key={habitat}
                type="button"
                onClick={() => onHabitatChange(habitat)}
                className={`px-3.5 py-2 text-sm font-medium rounded-md whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1b6b93] ${
                  active
                    ? 'bg-[#1b6b93] text-[#fcfaf4]'
                    : 'bg-[#fcfaf4] text-[#344238] border border-[#d5ccba] hover:border-[#1b6b93] hover:text-[#1b6b93]'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        {/* Live Search */}
        <div className="relative w-full lg:w-72 shrink-0">
          <Search
            className="w-4 h-4 text-[#4b5a4f] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search bird, food, or name..."
            aria-label="Search Telangana birds"
            className="w-full pl-9 pr-9 py-2 text-sm bg-[#fcfaf4] text-[#1e2b22] placeholder:text-[#6d7a70] border border-[#d5ccba] rounded-md focus:outline-none focus:ring-2 focus:ring-[#1b6b93] focus:border-[#1b6b93]"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="absolute right-2 top-1/2 -translate-y-1/2 w-6 h-6 flex items-center justify-center text-[#4b5a4f] hover:text-[#1e2b22] cursor-pointer"
              aria-label="Clear search"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between text-xs text-[#4b5a4f] mb-5 font-mono">
        <span className="tabular-nums">
          Showing {filteredBirds.length} of {BIRDS.length} species
          {initialHabitat !== 'All' ? ` in ${initialHabitat}` : ''}
        </span>
        {(initialHabitat !== 'All' || searchQuery) && (
          <button
            type="button"
            onClick={() => {
              onHabitatChange('All');
              setSearchQuery('');
            }}
            className="font-sans text-xs font-medium text-[#1b6b93] hover:underline cursor-pointer"
          >
            Reset filters
          </button>
        )}
      </div>

      {/* Bird Cards Grid */}
      {filteredBirds.length === 0 ? (
        <div className="rounded-lg border border-[#d5ccba] bg-[#fcfaf4] py-16 px-6 text-center">
          <p className="font-display text-xl font-semibold text-[#1e2b22]">
            No birds matched your search
          </p>
          <p className="text-sm text-[#4b5a4f] mt-2">
            Try searching for “fish”, “blue”, “stork”, or clear your habitat filter.
          </p>
          <button
            type="button"
            onClick={() => {
              onHabitatChange('All');
              setSearchQuery('');
            }}
            className="mt-5 px-4 py-2 text-sm font-medium text-[#fcfaf4] bg-[#2a5b40] hover:bg-[#204832] rounded-md transition-colors cursor-pointer"
          >
            Show All 8 Birds
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredBirds.map((bird, idx) => (
            <article
              key={bird.id}
              className="group card-reveal field-guide-card rounded-lg overflow-hidden flex flex-col"
              style={{ animationDelay: `${idx * 40}ms` }}
            >
              <button
                type="button"
                onClick={() => onSelectBirdId(bird.id)}
                className="block w-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1b6b93]"
              >
                <BirdMedia bird={bird} aspectClass="aspect-[4/3]" />
              </button>

              <div className="p-5 flex flex-col flex-1">
                <div className="flex items-center justify-between gap-2 text-xs text-[#4b5a4f]">
                  <span className="font-mono tabular-nums">Plate {bird.plateNumber}</span>
                  <span>{bird.habitats.join(' · ')}</span>
                </div>

                <h2 className="font-display text-xl font-semibold text-[#1e2b22] mt-1.5">
                  <button
                    type="button"
                    onClick={() => onSelectBirdId(bird.id)}
                    className="hover:text-[#1b6b93] transition-colors text-left cursor-pointer"
                  >
                    {bird.commonName}
                  </button>
                </h2>
                <p className="text-xs text-[#4b5a4f] mt-0.5">
                  <span className="italic">{bird.scientificName}</span>
                  <span className="mx-1.5" aria-hidden="true">
                    ·
                  </span>
                  <span>{bird.teluguName}</span>
                </p>

                <dl className="mt-4 pt-3.5 border-t border-[#e5decb] space-y-2.5 text-sm flex-1">
                  <div>
                    <dt className="text-xs font-medium text-[#2a5b40]">Habitat</dt>
                    <dd className="text-[#1e2b22]">{bird.habitats.join(', ')}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-[#a86416]">Food</dt>
                    <dd className="text-[#1e2b22]">{bird.food}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-[#1b6b93]">Interesting Fact</dt>
                    <dd className="text-[#344238] leading-relaxed">{bird.fact}</dd>
                  </div>
                </dl>

                <button
                  type="button"
                  onClick={() => onSelectBirdId(bird.id)}
                  className="mt-4 pt-3 border-t border-[#e5decb] text-xs font-medium text-[#1b6b93] hover:text-[#13506f] text-left cursor-pointer"
                >
                  Open full plate details
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Detailed Plate Modal */}
      {activeBird && (
        <div
          className="fixed inset-0 z-50 bg-[#1e2b22]/65 backdrop-blur-[2px] flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="plate-modal-title"
          onClick={() => onSelectBirdId(null)}
        >
          <div
            className="bg-[#fcfaf4] border border-[#d5ccba] rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl card-reveal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
              <div className="md:col-span-6 bg-[#ebe5d7] flex flex-col">
                <BirdMedia bird={activeBird} aspectClass="aspect-[4/3] md:aspect-auto md:h-full" />
              </div>

              <div className="md:col-span-6 p-6 sm:p-7 flex flex-col">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-mono text-xs text-[#2a5b40] tabular-nums">
                      Plate {activeBird.plateNumber}
                      {activeBird.specialTitle ? ` · ${activeBird.specialTitle}` : ''}
                    </p>
                    <h2
                      id="plate-modal-title"
                      className="font-display text-2xl sm:text-3xl font-semibold text-[#1e2b22] mt-1"
                    >
                      {activeBird.commonName}
                    </h2>
                    <p className="text-sm text-[#4b5a4f] mt-0.5">
                      <span className="italic">{activeBird.scientificName}</span>
                      <span className="mx-1.5" aria-hidden="true">
                        ·
                      </span>
                      <span>Telugu: {activeBird.teluguName}</span>
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectBirdId(null)}
                    className="w-9 h-9 rounded-md flex items-center justify-center text-[#4b5a4f] hover:bg-[#efe9dc] hover:text-[#1e2b22] shrink-0 cursor-pointer"
                    aria-label="Close plate details"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <dl className="mt-5 pt-4 border-t border-[#e2dac8] space-y-3 text-sm flex-1">
                  <div>
                    <dt className="text-xs font-medium text-[#2a5b40]">Habitat</dt>
                    <dd className="text-[#1e2b22] mt-0.5">{activeBird.habitats.join(', ')}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-[#a86416]">Favourite Food</dt>
                    <dd className="text-[#1e2b22] mt-0.5">{activeBird.food}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-[#4b5a4f]">Average Size</dt>
                    <dd className="text-[#1e2b22] mt-0.5 tabular-nums">{activeBird.size}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-[#4b5a4f]">Where to Spot in Telangana</dt>
                    <dd className="text-[#1e2b22] mt-0.5">{activeBird.whereToSpot}</dd>
                  </div>
                  <div className="pt-2">
                    <dt className="text-xs font-medium text-[#1b6b93]">Field Note</dt>
                    <dd className="text-[#344238] leading-relaxed mt-1">{activeBird.fact}</dd>
                  </div>
                </dl>

                <div className="mt-6 pt-4 border-t border-[#e2dac8] flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => handleModalStep(-1)}
                    className="inline-flex items-center gap-1 px-3 py-2 text-xs font-medium text-[#1e2b22] border border-[#d5ccba] rounded-md hover:bg-[#efe9dc] transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    Previous
                  </button>
                  <button
                    type="button"
                    onClick={() => handleModalStep(1)}
                    className="inline-flex items-center gap-1 px-3 py-2 text-xs font-medium text-[#1e2b22] border border-[#d5ccba] rounded-md hover:bg-[#efe9dc] transition-colors cursor-pointer"
                  >
                    Next
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
