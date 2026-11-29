import { RefreshCw } from 'lucide-react';
import SanctumBackdrop from './SanctumBackdrop';
import OracleTalisman from './OracleTalisman';
import CornerBrackets from './CornerBrackets';

interface ServiceUnavailableScreenProps {
  message: string;
  isChecking: boolean;
  onRetry: () => void;
}

export default function ServiceUnavailableScreen({
  message,
  isChecking,
  onRetry,
}: ServiceUnavailableScreenProps) {
  return (
    <div className="min-h-screen bg-[#111214] text-[#EAE4DA] flex flex-col items-center justify-center p-6 text-center relative overflow-hidden">
      <SanctumBackdrop />

      <div className="max-w-md w-full sanctum-glass sanctum-border rounded-2xl p-8 relative z-10 flex flex-col items-center overflow-hidden">
        <CornerBrackets />

        <div className="mb-5 relative z-10">
          <OracleTalisman size="md" pulse={false} />
        </div>

        <h1 className="relative z-10 font-editorial text-2xl font-medium text-[#EAE4DA] mb-2">
          Temporarily Unavailable
        </h1>

        <p className="relative z-10 font-sans text-sm text-[#8C9099] leading-relaxed mb-6">
          {message}
        </p>

        <button
          type="button"
          onClick={onRetry}
          disabled={isChecking}
          className="relative z-10 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#1E2128] hover:bg-[#262A33] border border-[#C8A26A]/30 font-sans text-xs font-medium text-[#D8B886] hover:text-[#EAE4DA] transition-colors disabled:opacity-50 cursor-pointer"
        >
          <RefreshCw size={14} className={isChecking ? 'animate-spin' : ''} />
          <span>{isChecking ? 'Checking...' : 'Check Again'}</span>
        </button>
      </div>
    </div>
  );
}
