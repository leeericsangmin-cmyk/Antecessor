import { motion } from 'motion/react';
import { CHARACTERS } from '../data/characters';
import { Character } from '../types';
import CharacterCard from './CharacterCard';
import { ArrowLeft } from 'lucide-react';
import { LegalTab } from './LegalModal';
import PWAInstallButton from './PWAInstallButton';
import SanctumBackdrop from './SanctumBackdrop';

interface CharacterSelectionProps {
  onSelect: (character: Character) => void;
  onBack: () => void;
  onOpenLegal: (tab: LegalTab) => void;
}

export default function CharacterSelection({ onSelect, onBack, onOpenLegal }: CharacterSelectionProps) {
  return (
    <div className="min-h-screen bg-[#111214] flex flex-col items-center justify-center px-6 py-10 md:p-10 overflow-x-hidden relative">
      <SanctumBackdrop />

      <div className="w-full max-w-5xl flex justify-start mb-6 relative z-10">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#16181D]/80 hover:bg-[#1E2128] border border-[#C8A26A]/25 hover:border-[#C8A26A]/50 font-sans text-xs font-medium text-[#D8B886] hover:text-[#EAE4DA] transition-colors duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A26A]/60 cursor-pointer"
        >
          <ArrowLeft size={14} />
          <span>Back</span>
        </button>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="text-center mb-11 relative z-10 max-w-2xl mx-auto"
      >
        <h1 className="font-editorial text-4xl sm:text-5xl md:text-6xl font-medium tracking-tight text-[#EAE4DA] mb-3">
          Antecessor
        </h1>
        <p className="font-sans text-[#B8B1A6] text-sm sm:text-base font-medium tracking-wide">
          Conversations with history
        </p>

        <p className="mt-4 font-sans text-xs text-[#8C9099] leading-relaxed max-w-xl mx-auto">
          One-time AI historical simulation for entertainment and educational purposes—not the real person or an official estate. Nothing you say is saved once you leave the chat, and responses may not be historically accurate.
        </p>

        <div className="mt-5 flex justify-center">
          <PWAInstallButton />
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-9 relative z-10">
        {CHARACTERS.map((char) => (
          <CharacterCard key={char.id} character={char} onSelect={onSelect} />
        ))}
      </div>

      <div className="mt-14 flex flex-col items-center gap-3 relative z-10">
        <div className="font-sans text-xs text-[#8C9099]">
          Pick someone to start a conversation
        </div>
        <div className="flex items-center gap-4 font-sans text-xs text-[#8C9099]">
          <button
            type="button"
            onClick={() => onOpenLegal('privacy')}
            className="hover:text-[#EAE4DA] underline underline-offset-4 transition-colors cursor-pointer"
          >
            Privacy Policy
          </button>
          <span className="text-[#8C9099]/40">•</span>
          <button
            type="button"
            onClick={() => onOpenLegal('terms')}
            className="hover:text-[#EAE4DA] underline underline-offset-4 transition-colors cursor-pointer"
          >
            Terms of Use
          </button>
        </div>
      </div>
    </div>
  );
}
