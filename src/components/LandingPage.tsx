import { motion } from 'motion/react';
import { ArrowRight, Smartphone } from 'lucide-react';
import { LegalTab } from './LegalModal';
import SanctumBackdrop from './SanctumBackdrop';
import OracleTalisman from './OracleTalisman';
import CornerBrackets from './CornerBrackets';

interface LandingPageProps {
  onStart: () => void;
  onOpenInstallGuide: () => void;
  onOpenLegal: (tab: LegalTab) => void;
}

export default function LandingPage({
  onStart,
  onOpenInstallGuide,
  onOpenLegal,
}: LandingPageProps) {
  return (
    <div className="min-h-screen bg-[#111214] flex flex-col items-center justify-center px-6 py-12 md:p-10 overflow-x-hidden relative">
      <SanctumBackdrop />

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-2xl w-full text-center relative z-10 flex flex-col items-center"
      >
        {/* Subtle Emblem */}
        <div className="mb-6">
          <OracleTalisman size="lg" pulse={false} />
        </div>

        {/* Clean Editorial Wordmark & Approachable Tagline */}
        <h1 className="font-editorial text-4xl sm:text-5xl md:text-6xl font-medium tracking-tight text-[#EAE4DA] mb-3 leading-tight">
          Antecessor
        </h1>
        <p className="font-sans text-[#B8B1A6] text-sm sm:text-base font-medium tracking-wide mb-8">
          Conversations with history
        </p>

        {/* Grounded Glass Card */}
        <div className="w-full sanctum-glass sanctum-border rounded-2xl p-7 md:p-9 mb-8 text-left relative overflow-hidden">
          <CornerBrackets />

          <p className="font-sans text-[15px] sm:text-base text-[#EAE4DA] leading-[1.7]">
            Start a one-on-one conversation with historical figures powered by AI. Ask them anything, explore how they saw the world, and hear their perspective in their own voice.
          </p>

          <div className="h-px w-full bg-[#C8A26A]/15 my-5" />

          <p className="font-sans text-xs text-[#8C9099] leading-relaxed">
            One-time AI historical simulation for entertainment and educational purposes—not the real person or an official estate. Nothing you say is saved once you leave the chat.
          </p>
        </div>

        {/* Primary & Secondary Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 w-full">
          <button
            type="button"
            onClick={onStart}
            className="w-full sm:w-auto min-h-[46px] inline-flex items-center justify-center gap-2 px-7 py-3 rounded-xl bg-[#C8A26A] hover:bg-[#D8B886] text-[#111214] font-sans text-sm font-semibold whitespace-nowrap transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D8B886] cursor-pointer"
          >
            <span>Start Chatting</span>
            <ArrowRight size={16} />
          </button>

          <button
            type="button"
            onClick={onOpenInstallGuide}
            className="w-full sm:w-auto min-h-[46px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#16181D]/80 hover:bg-[#1E2128] border border-[#C8A26A]/25 hover:border-[#C8A26A]/50 text-[#D8B886] font-sans text-sm font-medium whitespace-nowrap transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A26A]/60 cursor-pointer"
          >
            <Smartphone size={15} />
            <span>How to Download as App</span>
          </button>
        </div>

        {/* Legal Footer */}
        <div className="mt-12 flex items-center gap-4 font-sans text-xs text-[#8C9099]">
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
      </motion.div>
    </div>
  );
}
