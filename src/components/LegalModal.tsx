import { useEffect } from 'react';
import { X, ShieldCheck, FileText } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';
import CornerBrackets from './CornerBrackets';

export type LegalTab = 'privacy' | 'terms';

interface LegalModalProps {
  activeTab: LegalTab | null;
  onSelectTab: (tab: LegalTab) => void;
  onClose: () => void;
}

export default function LegalModal({ activeTab, onSelectTab, onClose }: LegalModalProps) {
  useEffect(() => {
    if (!activeTab) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeTab, onClose]);

  return (
    <AnimatePresence>
      {activeTab && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label={activeTab === 'privacy' ? 'Privacy Policy' : 'Terms of Use'}
            className="relative w-full max-w-xl sanctum-glass sanctum-border rounded-2xl overflow-hidden text-[#EAE4DA]"
          >
            <CornerBrackets />

            {/* Header & Tabs */}
            <div className="relative z-10 flex items-center justify-between px-6 py-4 border-b border-[#C8A26A]/15 bg-[#111214]/65">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onSelectTab('privacy')}
                  className={cn(
                    'flex items-center gap-2 px-3 py-1.5 rounded-lg font-sans text-xs font-medium transition-colors cursor-pointer',
                    activeTab === 'privacy'
                      ? 'bg-[#C8A26A]/15 text-[#D8B886] border border-[#C8A26A]/35'
                      : 'text-[#8C9099] hover:text-[#EAE4DA]'
                  )}
                >
                  <ShieldCheck size={14} />
                  Privacy Policy
                </button>
                <button
                  type="button"
                  onClick={() => onSelectTab('terms')}
                  className={cn(
                    'flex items-center gap-2 px-3 py-1.5 rounded-lg font-sans text-xs font-medium transition-colors cursor-pointer',
                    activeTab === 'terms'
                      ? 'bg-[#C8A26A]/15 text-[#D8B886] border border-[#C8A26A]/35'
                      : 'text-[#8C9099] hover:text-[#EAE4DA]'
                  )}
                >
                  <FileText size={14} />
                  Terms of Use
                </button>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close dialog"
                className="p-1.5 rounded-lg text-[#8C9099] hover:text-[#EAE4DA] transition-colors cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            {/* Body */}
            <div className="relative z-10 p-6 max-h-[70vh] overflow-y-auto space-y-4 font-sans text-sm leading-relaxed text-[#B8B1A6]">
              {activeTab === 'privacy' ? (
                <>
                  <div>
                    <h2 className="font-editorial text-xl font-medium text-[#EAE4DA]">
                      Privacy Policy
                    </h2>
                    <p className="text-xs text-[#8C9099] mt-1">
                      Last Updated: November 28, 2026
                    </p>
                  </div>
                  <p className="text-[#8C9099]">
                    This application is a free, browser-based historical AI chat experience. We aim to collect and retain as little data as possible.
                  </p>
                  <div className="space-y-4">
                    <div>
                      <h3 className="font-sans text-xs font-semibold text-[#C8A26A] mb-1">
                        1. One-Time Chat &amp; No Saved History
                      </h3>
                      <p>
                        Each chat is a one-time session. Your messages stay only in temporary browser memory while the chatroom is open and are immediately cleared when you leave the chat or refresh the page. Our server does not store chat transcripts anywhere.
                      </p>
                    </div>
                    <div>
                      <h3 className="font-sans text-xs font-semibold text-[#C8A26A] mb-1">
                        2. Google Gemini Free-Tier Processing
                      </h3>
                      <p>
                        When you send a message, your recent conversation text is forwarded through our server to Google&apos;s Gemini API under free-tier terms. Under Google&apos;s free-tier terms, prompts and generated responses may be reviewed by humans and used by Google to improve its products and models.
                      </p>
                    </div>
                    <div>
                      <h3 className="font-sans text-xs font-semibold text-[#C8A26A] mb-1">
                        3. Do Not Share Sensitive Information
                      </h3>
                      <p>
                        Because messages are processed by an external AI service on the free tier, please do not enter personal, confidential, financial, medical, or sensitive information.
                      </p>
                    </div>
                    <div>
                      <h3 className="font-sans text-xs font-semibold text-[#C8A26A] mb-1">
                        4. Temporary Rate-Limit Counters
                      </h3>
                      <p>
                        To keep the free service working fairly for everyone, our server temporarily tracks request counts per IP address in memory (up to 10 requests per minute and 50 per day). These counters automatically expire and reset.
                      </p>
                    </div>
                    <div>
                      <h3 className="font-sans text-xs font-semibold text-[#C8A26A] mb-1">
                        5. Contact
                      </h3>
                      <p>
                        If you have questions about privacy, feedback, or content takedown requests, please email{' '}
                        <a
                          href="mailto:sl6362@nyu.edu"
                          className="text-[#D8B886] hover:text-[#EAE4DA] underline underline-offset-2 transition-colors"
                        >
                          sl6362@nyu.edu
                        </a>
                        .
                      </p>
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <div>
                    <h2 className="font-editorial text-xl font-medium text-[#EAE4DA]">
                      Terms of Use
                    </h2>
                    <p className="text-xs text-[#8C9099] mt-1">
                      Last Updated: November 28, 2026
                    </p>
                  </div>
                  <p className="text-[#8C9099]">
                    By using this application, you agree to the following simple rules:
                  </p>
                  <div className="space-y-4">
                    <div>
                      <h3 className="font-sans text-xs font-semibold text-[#C8A26A] mb-1">
                        1. AI Historical Simulation
                      </h3>
                      <p>
                        All characters and conversations are AI-generated simulations created for educational and entertainment purposes only. This app is not affiliated with, endorsed by, or representative of any historical figure or official estate.
                      </p>
                    </div>
                    <div>
                      <h3 className="font-sans text-xs font-semibold text-[#C8A26A] mb-1">
                        2. Accuracy &amp; Historical Context
                      </h3>
                      <p>
                        AI-generated replies may contain factual inaccuracies or reflect viewpoints associated with the historical era being simulated. Do not rely on responses for factual, legal, medical, or professional advice.
                      </p>
                    </div>
                    <div>
                      <h3 className="font-sans text-xs font-semibold text-[#C8A26A] mb-1">
                        3. Prohibited Conduct
                      </h3>
                      <p>
                        Automated scraping, bot traffic, spamming, attempting to bypass rate or character limits, or using the service for illegal, harmful, or abusive purposes is strictly prohibited.
                      </p>
                    </div>
                    <div>
                      <h3 className="font-sans text-xs font-semibold text-[#C8A26A] mb-1">
                        4. Free Service Limits
                      </h3>
                      <p>
                        This app is provided free of charge &ldquo;as is&rdquo; with shared capacity limits (500 characters per message, 10 messages per minute, and 50 messages per day per visitor) and may occasionally be unavailable if shared quotas are reached.
                      </p>
                    </div>
                    <div>
                      <h3 className="font-sans text-xs font-semibold text-[#C8A26A] mb-1">
                        5. Minimum Age
                      </h3>
                      <p>
                        This app is intended for users aged 13 and older, or the minimum age required for digital consent in your country or region.
                      </p>
                    </div>
                    <div>
                      <h3 className="font-sans text-xs font-semibold text-[#C8A26A] mb-1">
                        6. Contact
                      </h3>
                      <p>
                        For questions, feedback, or takedown requests regarding these terms or the app, please contact{' '}
                        <a
                          href="mailto:sl6362@nyu.edu"
                          className="text-[#D8B886] hover:text-[#EAE4DA] underline underline-offset-2 transition-colors"
                        >
                          sl6362@nyu.edu
                        </a>
                        .
                      </p>
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Footer */}
            <div className="relative z-10 px-6 py-3 border-t border-[#C8A26A]/15 bg-[#111214]/50 flex justify-end">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-1.5 rounded-xl bg-[#1E2128] hover:bg-[#262A33] border border-[#C8A26A]/25 font-sans text-xs font-medium text-[#EAE4DA] transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
