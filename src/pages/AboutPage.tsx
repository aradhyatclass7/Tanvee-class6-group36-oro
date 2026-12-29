import React from 'react';
import { BookOpen, Droplets, HeartHandshake, Leaf, ShieldCheck, Trees } from 'lucide-react';
import { FeatherMotif, LeafSprig } from '../components/FieldGuideArt';

const WHY_PROTECT = [
  {
    icon: <Leaf className="w-5 h-5" />,
    title: 'Seed Spreaders',
    text: 'Parakeets and koels carry fruit seeds across miles, helping new neem, banyan, and jamun trees sprout naturally.',
  },
  {
    icon: <ShieldCheck className="w-5 h-5" />,
    title: 'Natural Pest Helpers',
    text: 'Indian Rollers, Green Bee-eaters, and Black Drongos eat thousands of crop-eating insects so farms stay healthy.',
  },
  {
    icon: <Droplets className="w-5 h-5" />,
    title: 'Clean Lake Indicators',
    text: 'When Painted Storks and Little Egrets return to a wetland, it tells scientists that the water and fish life are healthy.',
  },
];

const STUDENT_TIPS = [
  {
    number: '01',
    title: 'Keep a Summer Water Bowl',
    text: 'Place a shallow clay dish of fresh water in the shade on your balcony or garden. Change the water every morning.',
  },
  {
    number: '02',
    title: 'Watch Quietly & Keep a Notebook',
    text: 'Observe birds from a respectful distance—note their feather colours, beak shape, and whether they walk, hop, or fly.',
  },
  {
    number: '03',
    title: 'Protect Local Trees & Lakes',
    text: 'Never litter near tanks or ponds, avoid disturbing nests, and celebrate festivals without loud noise under roosting trees.',
  },
  {
    number: '04',
    title: 'Learn Local & English Names',
    text: 'Sharing names like Pala Pitta (Indian Roller) and Nemali (Peafowl) helps family and friends notice the birds right outside.',
  },
];

export function AboutPage() {
  return (
    <div className="max-w-5xl mx-auto px-5 sm:px-8 pt-10 sm:pt-14 pb-10">
      {/* Header */}
      <div className="max-w-3xl">
        <p className="text-xs font-mono text-[#2a5b40] tracking-wider mb-1">
          About This Field Guide
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#1e2b22]">
          Learning to Notice &amp; Protect Our Feathered Neighbours
        </h1>
        <p className="text-base sm:text-[17px] leading-relaxed text-[#4b5a4f] mt-4">
          <strong className="text-[#1e2b22] font-semibold">Birds of Telangana</strong> was created
          specifically for Class 6 students. Its goal is to turn local wildlife into something
          colourful, memorable, and easy to explain during classroom lessons and science
          exhibitions.
        </p>
      </div>

      {/* Purpose Section */}
      <section className="mt-10 rounded-xl bg-[#fcfaf4] border border-[#d5ccba] p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        <div className="md:col-span-4 flex items-start gap-3">
          <div className="w-10 h-10 rounded-md bg-[#1b6b93] text-[#fcfaf4] flex items-center justify-center shrink-0">
            <BookOpen className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-display text-xl font-semibold text-[#1e2b22]">
              Project Purpose
            </h2>
            <p className="text-xs font-mono text-[#4b5a4f] mt-0.5">Designed for Class 6</p>
          </div>
        </div>
        <div className="md:col-span-8 space-y-3 text-[#344238] text-[15.5px] leading-relaxed">
          <p>
            Many students learn about distant animals from textbooks, yet miss the amazing birds
            perched on the very neem tree outside their school gate. By bringing together
            photographs, hand-drawn field plates, Telugu names, habitat filters, and a quick quiz,
            this guide encourages young learners to step outside and look up.
          </p>
          <p>
            Every bird card uses short, simple sentences so students can easily describe a bird’s
            habitat, food, and one fun fact without needing complicated scientific jargon.
          </p>
        </div>
      </section>

      {/* Why Protecting Birds Matters */}
      <section className="py-14">
        <div className="flex items-center gap-3 mb-7">
          <Trees className="w-6 h-6 text-[#2a5b40]" />
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#1e2b22]">
            Why Protecting Birds Matters
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {WHY_PROTECT.map((item) => (
            <div
              key={item.title}
              className="field-guide-card rounded-lg p-6 flex flex-col"
            >
              <div className="w-10 h-10 rounded-md bg-[#e5ece0] text-[#2a5b40] flex items-center justify-center mb-4">
                {item.icon}
              </div>
              <h3 className="font-display text-lg font-semibold text-[#1e2b22]">
                {item.title}
              </h3>
              <p className="text-sm text-[#4b5a4f] leading-relaxed mt-2">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="leaf-border-rule" aria-hidden="true" />

      {/* Student Learning Section */}
      <section className="py-14">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-mono text-[#a86416] tracking-wider mb-1">
              Student Learning Corner
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#1e2b22]">
              How Class 6 Students Can Become Junior Birdwatchers
            </h2>
          </div>
          <LeafSprig className="w-24 h-7 shrink-0" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {STUDENT_TIPS.map((tip) => (
            <div
              key={tip.number}
              className="bg-[#efe9dc]/65 border border-[#d5ccba] rounded-lg p-5 flex gap-4 items-start"
            >
              <span className="font-mono text-sm font-medium text-[#1b6b93] tabular-nums shrink-0 mt-0.5">
                {tip.number}.
              </span>
              <div>
                <h3 className="font-display text-lg font-semibold text-[#1e2b22]">
                  {tip.title}
                </h3>
                <p className="text-sm text-[#344238] leading-relaxed mt-1.5">{tip.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="leaf-border-rule" aria-hidden="true" />

      {/* Equal Project Credits */}
      <section className="pt-14 pb-4">
        <div className="text-center max-w-xl mx-auto mb-8">
          <div className="inline-flex items-center gap-2 text-[#2a5b40] mb-2">
            <HeartHandshake className="w-5 h-5" />
            <span className="text-xs font-mono tracking-wider">Equal Teamwork</span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#1e2b22]">
            Project Credits
          </h2>
          <p className="text-sm text-[#4b5a4f] mt-2">
            Both team members contributed equally to researching Telangana’s birds, planning the
            field-guide design, writing facts, and checking the quiz questions.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="field-guide-card rounded-xl p-7 text-center flex flex-col items-center">
            <div className="w-12 h-12 rounded-full bg-[#e5ece0] text-[#2a5b40] flex items-center justify-center mb-4">
              <FeatherMotif className="w-7 h-7" />
            </div>
            <p className="text-xs font-mono text-[#4b5a4f] tracking-wider">
              Co-Creator · Equal Contribution
            </p>
            <h3 className="font-display text-xl font-semibold text-[#1e2b22] mt-1.5">
              Project Partner 1
            </h3>
            <p className="text-sm text-[#4b5a4f] leading-relaxed mt-2 max-w-xs">
              Shared responsibility for species research, habitat guides, bird facts, and
              interactive quiz review.
            </p>
          </div>

          <div className="field-guide-card rounded-xl p-7 text-center flex flex-col items-center">
            <div className="w-12 h-12 rounded-full bg-[#dfecf2] text-[#1b6b93] flex items-center justify-center mb-4">
              <FeatherMotif className="w-7 h-7" />
            </div>
            <p className="text-xs font-mono text-[#4b5a4f] tracking-wider">
              Co-Creator · Equal Contribution
            </p>
            <h3 className="font-display text-xl font-semibold text-[#1e2b22] mt-1.5">
              Project Partner 2
            </h3>
            <p className="text-sm text-[#4b5a4f] leading-relaxed mt-2 max-w-xs">
              Shared responsibility for field-guide layout, visual curation, student learning
              notes, and presentation testing.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
