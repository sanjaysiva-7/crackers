import { Sparkles } from 'lucide-react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const ITEMS = [
  'Diwali Courtyard Light',
  'Royal Wedding Cold Sparks',
  'Artisanal Sparklers',
  'Aerial Chrysanthemums',
  'Safety-First Guidance',
  'Mindful Celebrations',
];

export default function FestiveMarquee() {
  const { shouldReduceEffects } = useReducedMotion();

  const list = shouldReduceEffects ? ITEMS : [...ITEMS, ...ITEMS];

  return (
    <div
      aria-hidden="true"
      className="relative z-10 overflow-hidden border-y border-[#F7C948]/14 bg-[#0D0C17]/90 py-3.5 backdrop-blur-md"
    >
      <div className={shouldReduceEffects ? 'flex flex-wrap justify-center gap-6 px-4' : 'animate-marquee items-center gap-10'}>
        {list.map((label, idx) => (
          <div key={`${label}-${idx}`} className="flex shrink-0 items-center gap-10">
            <span className="text-[11px] font-semibold tracking-[0.26em] text-[#F7C948]/85 uppercase">
              {label}
            </span>
            <Sparkles className="h-3 w-3 text-[#FF7A18]/75" />
          </div>
        ))}
      </div>
    </div>
  );
}

