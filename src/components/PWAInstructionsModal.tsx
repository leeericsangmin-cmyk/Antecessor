import { useEffect } from 'react';
import { X, Smartphone, Share, MoreVertical, Monitor, Download, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import CornerBrackets from './CornerBrackets';

interface PWAInstructionsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function PWAInstructionsModal({ isOpen, onClose }: PWAInstructionsModalProps) {
  const { isInstallable, isInstalled, install } = usePWAInstall();

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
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
            aria-label="How to download Antecessor as a PWA"
            className="relative w-full max-w-xl sanctum-glass sanctum-border rounded-2xl overflow-hidden text-[#EAE4DA]"
          >
            <CornerBrackets />

            {/* Header */}
            <div className="relative z-10 flex items-center justify-between px-6 py-4 border-b border-[#C8A26A]/15 bg-[#111214]/65">
              <div className="flex items-center gap-2.5">
                <Smartphone size={17} className="text-[#C8A26A]" />
                <h2 className="font-editorial text-base sm:text-lg font-medium text-[#EAE4DA]">
                  Install Antecessor on Your Device
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close install instructions"
                className="p-1.5 rounded-lg text-[#8C9099] hover:text-[#EAE4DA] transition-colors cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            {/* Body */}
            <div className="relative z-10 p-6 max-h-[75vh] overflow-y-auto space-y-5 font-sans text-sm leading-relaxed text-[#B8B1A6]">
              <p className="text-[#8C9099] text-xs sm:text-sm">
                Antecessor works as a Progressive Web App (PWA), so you can add it directly to your phone or computer home screen like a native app—no app store required.
              </p>

              {isInstalled && (
                <div className="flex items-center gap-2.5 py-2 text-[#C8A26A] text-xs font-medium">
                  <CheckCircle2 size={16} className="flex-shrink-0" />
                  <span>Antecessor is already installed on this device.</span>
                </div>
              )}

              {isInstallable && !isInstalled && (
                <div className="flex items-center justify-between gap-4 py-3 border-y border-[#C8A26A]/15">
                  <span className="text-xs text-[#EAE4DA]">
                    Your browser supports one-tap installation right now.
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      void install();
                    }}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#C8A26A] hover:bg-[#D8B886] text-[#111214] font-sans text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer"
                  >
                    <Download size={14} />
                    <span>Install Now</span>
                  </button>
                </div>
              )}

              {/* iPhone / iPad */}
              <div className="space-y-2 pt-1">
                <div className="flex items-center gap-2 font-sans text-xs font-semibold text-[#C8A26A]">
                  <Share size={14} />
                  <span>iPhone &amp; iPad (Safari)</span>
                </div>
                <ol className="list-decimal list-inside space-y-1.5 text-sm text-[#B8B1A6]">
                  <li>Open Antecessor in <strong className="text-[#EAE4DA]">Safari</strong>.</li>
                  <li>Tap the <strong className="text-[#EAE4DA]">Share</strong> button (the square with an upward arrow) in Safari&apos;s toolbar.</li>
                  <li>Scroll down and tap <strong className="text-[#EAE4DA]">Add to Home Screen</strong>.</li>
                  <li>Tap <strong className="text-[#EAE4DA]">Add</strong> in the top-right corner to place Antecessor on your home screen.</li>
                </ol>
              </div>

              <div className="h-px bg-[#C8A26A]/15" />

              {/* Android */}
              <div className="space-y-2">
                <div className="flex items-center gap-2 font-sans text-xs font-semibold text-[#C8A26A]">
                  <MoreVertical size={14} />
                  <span>Android (Chrome)</span>
                </div>
                <ol className="list-decimal list-inside space-y-1.5 text-sm text-[#B8B1A6]">
                  <li>Open Antecessor in <strong className="text-[#EAE4DA]">Google Chrome</strong>.</li>
                  <li>Tap the <strong className="text-[#EAE4DA]">three-dot menu</strong> (<code className="text-[#C8A26A]">⋮</code>) in the top-right corner.</li>
                  <li>Tap <strong className="text-[#EAE4DA]">Install app</strong> or <strong className="text-[#EAE4DA]">Add to Home screen</strong>.</li>
                  <li>Confirm by tapping <strong className="text-[#EAE4DA]">Install</strong>.</li>
                </ol>
              </div>

              <div className="h-px bg-[#C8A26A]/15" />

              {/* Desktop */}
              <div className="space-y-2">
                <div className="flex items-center gap-2 font-sans text-xs font-semibold text-[#C8A26A]">
                  <Monitor size={14} />
                  <span>Desktop (Chrome / Edge)</span>
                </div>
                <ol className="list-decimal list-inside space-y-1.5 text-sm text-[#B8B1A6]">
                  <li>Look for the <strong className="text-[#EAE4DA]">Install</strong> icon on the right side of your browser&apos;s address bar.</li>
                  <li>Or open the browser menu and choose <strong className="text-[#EAE4DA]">Install Antecessor</strong>.</li>
                </ol>
              </div>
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
