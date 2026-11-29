import { motion } from 'motion/react';
import { Character } from '../types';
import CornerBrackets from './CornerBrackets';
import OracleTalisman from './OracleTalisman';

interface CharacterCardProps {
  character: Character;
  onSelect: (character: Character) => void;
}

function EraSigilWatermark({ characterId }: { characterId: string }) {
  if (characterId === 'churchill') {
    return (
      <svg
        viewBox="0 0 160 160"
        fill="none"
        aria-hidden="true"
        className="w-36 h-36 text-[#C8A26A]/[0.055] group-hover:text-[#C8A26A]/[0.095] transition-colors duration-300"
      >
        <circle cx="80" cy="80" r="62" stroke="currentColor" strokeWidth="0.9" strokeDasharray="3 5" />
        <circle cx="80" cy="80" r="46" stroke="currentColor" strokeWidth="0.7" />
        <polygon points="80,14 86,74 146,80 86,86 80,146 74,86 14,80 74,74" stroke="currentColor" strokeWidth="0.9" />
        <path d="M56 46 L68 34 L80 44 L92 34 L104 46" stroke="currentColor" strokeWidth="1" />
        <circle cx="80" cy="80" r="5" stroke="currentColor" strokeWidth="1" />
      </svg>
    );
  }

  if (characterId === 'peter-the-great') {
    return (
      <svg
        viewBox="0 0 160 160"
        fill="none"
        aria-hidden="true"
        className="w-36 h-36 text-[#C8A26A]/[0.055] group-hover:text-[#C8A26A]/[0.095] transition-colors duration-300"
      >
        <circle cx="80" cy="80" r="64" stroke="currentColor" strokeWidth="0.9" />
        <circle cx="80" cy="80" r="50" stroke="currentColor" strokeWidth="0.7" strokeDasharray="2 4" />
        <path d="M30 105 A60 60 0 0 1 130 105" stroke="currentColor" strokeWidth="0.9" />
        <line x1="80" y1="16" x2="42" y2="128" stroke="currentColor" strokeWidth="0.8" />
        <line x1="80" y1="16" x2="118" y2="128" stroke="currentColor" strokeWidth="0.8" />
        <ellipse cx="80" cy="80" rx="58" ry="20" transform="rotate(-24 80 80)" stroke="currentColor" strokeWidth="0.7" />
        <circle cx="80" cy="16" r="4" stroke="currentColor" strokeWidth="1" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 160 160"
      fill="none"
      aria-hidden="true"
      className="w-36 h-36 text-[#C8A26A]/[0.055] group-hover:text-[#C8A26A]/[0.095] transition-colors duration-300"
    >
      <circle cx="80" cy="80" r="60" stroke="currentColor" strokeWidth="0.9" />
      <ellipse cx="80" cy="80" rx="60" ry="24" stroke="currentColor" strokeWidth="0.75" />
      <ellipse cx="80" cy="80" rx="24" ry="60" stroke="currentColor" strokeWidth="0.75" />
      <ellipse cx="80" cy="80" rx="56" ry="20" transform="rotate(45 80 80)" stroke="currentColor" strokeWidth="0.65" strokeDasharray="3 4" />
      <path d="M40 120 C24 96 24 62 42 40" stroke="currentColor" strokeWidth="1.1" strokeDasharray="4 4" />
      <path d="M120 120 C136 96 136 62 118 40" stroke="currentColor" strokeWidth="1.1" strokeDasharray="4 4" />
    </svg>
  );
}

export default function CharacterCard({ character, onSelect }: CharacterCardProps) {
  return (
    <motion.button
      type="button"
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.985 }}
      onClick={() => onSelect(character)}
      className="relative w-72 sm:w-[18.5rem] min-h-[20.5rem] sanctum-glass sanctum-border hover:border-[#C8A26A]/45 rounded-2xl p-8 flex flex-col justify-between items-center text-center group transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A26A]/70 overflow-hidden cursor-pointer"
    >
      <CornerBrackets />

      {/* Subtle sigil watermark behind figure name */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <EraSigilWatermark characterId={character.id} />
      </div>

      {/* Top Emblem */}
      <div className="relative z-10 mt-1 transition-transform duration-300 group-hover:scale-105">
        <OracleTalisman size="sm" pulse={false} />
      </div>

      {/* Identity Info */}
      <div className="relative z-10 flex-1 flex flex-col justify-center items-center py-5">
        <h3 className="font-editorial text-[1.7rem] font-medium tracking-tight text-[#EAE4DA] group-hover:text-[#D8B886] transition-colors duration-200 leading-snug">
          {character.name}
        </h3>
        <div className="h-px w-12 bg-[#C8A26A]/30 my-3.5 group-hover:w-20 transition-all duration-300" />
        <p className="font-sans text-xs text-[#8C9099] font-medium">
          {character.era}
        </p>
      </div>

      {/* Approachable Status Label */}
      <div className="relative z-10 mb-1 flex items-center justify-center">
        <span className="font-sans text-xs font-medium text-[#C8A26A]">
          Available to Chat
        </span>
      </div>
    </motion.button>
  );
}
