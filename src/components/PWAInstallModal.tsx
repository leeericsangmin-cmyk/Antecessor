import { useEffect } from 'react';
import { X, Download, Smartphone, Monitor, Share } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface PWAInstallModalProps {
  isOpen: boolean;
  isInstallable: boolean;
  isIOS: boolean;
  onInstall: () => Promise<boolean>;
  onClose: () => void;
}

export default function PWAInstallModal({
  isOpen,
  isInstallable,
  isIOS,
  onInstall,
  onClose,
}: PWAInstallModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const handleInstallClick = async () => {
    const installed = await onInstall();
    if (installed) {
      onClose();
    }
  };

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
            aria-label="Install Antecessor App"
            className="w-full max-w-xl bg-sidebar border border-border rounded-2xl shadow-2xl overflow-hidden text-text-primary"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-border bg-canvas/60">
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-lg bg-gold/15 border border-gold/30 flex items-center justify-center text-gold">
                  <Download size={15} />
                </div>
                <h2 className="text-sm font-bold uppercase tracking-wider text-white">
                  Install Antecessor App
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close install guide"
                className="p-1.5 rounded-lg text-text-secondary hover:text-text-primary hover:bg-surface transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            {/* Body */}
            <div className="p-6 max-h-[75vh] overflow-y-auto space-y-5 text-sm leading-relaxed text-text-muted">
              <p className="text-text-secondary">
                Install <span className="text-gold font-semibold">Antecessor</span> on your home screen or desktop for a clean, full-screen app experience without browser tabs.
              </p>

              {isInstallable && (
                <div className="p-4 rounded-xl bg-gold/10 border border-gold/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-gold">
                      Ready to Install
                    </p>
                    <p className="text-xs text-text-secondary mt-0.5">
                      Your browser supports one-click installation.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleInstallClick}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-gold hover:bg-gold-light text-canvas font-bold text-xs uppercase tracking-wider transition-colors shadow-lg cursor-pointer flex-shrink-0"
                  >
                    <Download size={14} />
                    Install Now
                  </button>
                </div>
              )}

              <div className="space-y-3">
                {/* iPhone / iPad (Safari) */}
                <div className={`p-4 rounded-xl border ${isIOS ? 'bg-surface/60 border-gold/40' : 'bg-canvas/50 border-border/70'}`}>
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gold mb-1.5">
                    <Share size={14} />
                    <span>iPhone / iPad (Safari)</span>
                  </div>
                  <ol className="list-decimal pl-5 space-y-1 text-xs text-text-muted">
                    <li>Open this page in <strong className="text-white">Safari</strong>.</li>
                    <li>Tap the <strong className="text-white">Share</strong> button in Safari&apos;s toolbar.</li>
                    <li>Scroll down and tap <strong className="text-white">Add to Home Screen</strong>, then tap <strong className="text-white">Add</strong>.</li>
                  </ol>
                </div>

                {/* Android (Chrome) */}
                <div className="p-4 rounded-xl bg-canvas/50 border border-border/70">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gold mb-1.5">
                    <Smartphone size={14} />
                    <span>Android (Chrome)</span>
                  </div>
                  <ol className="list-decimal pl-5 space-y-1 text-xs text-text-muted">
                    <li>If available, tap <strong className="text-white">Install Now</strong> above.</li>
                    <li>Otherwise, tap the <strong className="text-white">&#8942; Menu</strong> icon in the top-right corner of Chrome.</li>
                    <li>Tap <strong className="text-white">Install app</strong> or <strong className="text-white">Add to Home screen</strong>.</li>
                  </ol>
                </div>

                {/* Desktop (Chrome / Edge) */}
                <div className="p-4 rounded-xl bg-canvas/50 border border-border/70">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gold mb-1.5">
                    <Monitor size={14} />
                    <span>Desktop (Chrome / Edge)</span>
                  </div>
                  <ol className="list-decimal pl-5 space-y-1 text-xs text-text-muted">
                    <li>Click <strong className="text-white">Install Now</strong> above if shown.</li>
                    <li>Or click the <strong className="text-white">Install</strong> icon on the right side of your browser&apos;s address bar.</li>
                  </ol>
                </div>
              </div>

              <p className="text-[11px] text-text-secondary/80">
                Note: An active internet connection is required to open and chat with Antecessor.
              </p>
            </div>

            {/* Footer */}
            <div className="px-6 py-3 border-t border-border bg-canvas/40 flex justify-end">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-1.5 rounded-lg bg-surface hover:bg-surface/80 text-xs font-semibold uppercase tracking-wider text-white transition-colors"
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
