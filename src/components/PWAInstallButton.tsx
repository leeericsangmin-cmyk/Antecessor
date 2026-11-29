import { useState } from 'react';
import { Download, Share, PlusSquare, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import CornerBrackets from './CornerBrackets';

export default function PWAInstallButton() {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={install}
        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#16181D]/80 hover:bg-[#1E2128] border border-[#C8A26A]/25 hover:border-[#C8A26A]/50 text-[#D8B886] hover:text-[#EAE4DA] font-sans text-xs font-medium whitespace-nowrap transition-colors duration-200 cursor-pointer"
      >
        <Download size={14} />
        <span>Install App</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#16181D]/80 hover:bg-[#1E2128] border border-[#C8A26A]/25 hover:border-[#C8A26A]/50 text-[#D8B886] hover:text-[#EAE4DA] font-sans text-xs font-medium whitespace-nowrap transition-colors duration-200 cursor-pointer"
        >
          <Download size={14} />
          <span>Install App</span>
        </button>

        {showIOSGuide && (
          <div
            onClick={() => setShowIOSGuide(false)}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-label="Install Antecessor on iPhone or iPad"
              className="relative w-full max-w-sm sanctum-glass sanctum-border rounded-2xl p-6 text-left text-[#EAE4DA] overflow-hidden"
            >
              <CornerBrackets />
              <div className="flex items-center justify-between mb-3 relative z-10">
                <h3 className="font-editorial text-lg font-medium text-[#EAE4DA]">
                  Install Antecessor
                </h3>
                <button
                  type="button"
                  onClick={() => setShowIOSGuide(false)}
                  aria-label="Close install guide"
                  className="p-1.5 rounded-lg text-[#8C9099] hover:text-[#EAE4DA] transition-colors cursor-pointer"
                >
                  <X size={16} />
                </button>
              </div>
              <p className="font-sans text-xs text-[#8C9099] leading-relaxed mb-4 relative z-10">
                Add Antecessor to your home screen for a full-screen mobile experience:
              </p>
              <ol className="space-y-3 font-sans text-sm text-[#B8B1A6] relative z-10">
                <li className="flex items-center gap-3">
                  <span className="w-7 h-7 rounded-lg bg-[#C8A26A]/10 border border-[#C8A26A]/25 flex items-center justify-center text-[#C8A26A] flex-shrink-0">
                    <Share size={14} />
                  </span>
                  <span>
                    1. Tap the <strong className="text-[#EAE4DA]">Share</strong> button in Safari&apos;s toolbar.
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-7 h-7 rounded-lg bg-[#C8A26A]/10 border border-[#C8A26A]/25 flex items-center justify-center text-[#C8A26A] flex-shrink-0">
                    <PlusSquare size={14} />
                  </span>
                  <span>
                    2. Scroll down and tap <strong className="text-[#EAE4DA]">Add to Home Screen</strong>.
                  </span>
                </li>
              </ol>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="relative z-10 mt-5 w-full py-2.5 rounded-xl bg-[#1E2128] hover:bg-[#262A33] border border-[#C8A26A]/25 font-sans text-xs font-medium text-[#EAE4DA] transition-colors cursor-pointer"
              >
                Got It
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
}
