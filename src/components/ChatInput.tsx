import { useRef, useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { MAX_USER_MESSAGE_CHARS } from '../constants';
import { LegalTab } from './LegalModal';

interface ChatInputProps {
  onSend: (message: string) => void;
  onOpenLegal: (tab: LegalTab) => void;
  placeholder?: string;
  disabled?: boolean;
}

export default function ChatInput({ onSend, onOpenLegal, placeholder, disabled }: ChatInputProps) {
  const [input, setInput] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 200)}px`;
    }
  }, [input]);

  const handleSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    const trimmed = input.trim();
    if (trimmed && trimmed.length <= MAX_USER_MESSAGE_CHARS && !disabled) {
      onSend(trimmed);
      setInput('');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const canSend = Boolean(input.trim()) && !disabled;
  const isNearLimit = input.length >= MAX_USER_MESSAGE_CHARS - 50;

  return (
    <div className="w-full max-w-3xl mx-auto px-6 pb-5 mt-2">
      {/* Grounded charcoal pill bar with matte sandstone border */}
      <div
        className={cn(
          'relative rounded-3xl bg-[#16181D]/92 backdrop-blur-xl border border-[#C8A26A]/22 px-2.5 py-2 pr-3 flex items-center gap-3 transition-colors duration-200 shadow-[0_12px_32px_rgba(0,0,0,0.45)]',
          !disabled && 'focus-within:border-[#C8A26A]/55'
        )}
      >
        <textarea
          ref={textareaRef}
          rows={1}
          value={input}
          maxLength={MAX_USER_MESSAGE_CHARS}
          onChange={(e) => setInput(e.target.value.slice(0, MAX_USER_MESSAGE_CHARS))}
          onKeyDown={handleKeyDown}
          placeholder={placeholder || 'Ask a question...'}
          className="flex-1 bg-transparent border-none focus:ring-0 focus:outline-none px-4 py-2.5 font-sans text-[15px] text-[#EAE4DA] placeholder-[#8C9099] resize-none overflow-hidden"
          disabled={disabled}
        />

        <div className="flex items-center gap-2.5 flex-shrink-0">
          <span
            className={cn(
              'font-sans text-[11px] tabular-nums transition-colors select-none',
              isNearLimit ? 'text-[#C8A26A]' : 'text-[#8C9099]/80'
            )}
          >
            {input.length}/{MAX_USER_MESSAGE_CHARS}
          </span>

          <button
            type="button"
            onClick={() => handleSubmit()}
            disabled={!canSend}
            aria-label="Send message"
            className={cn(
              'w-10 h-10 rounded-full flex items-center justify-center transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D8B886]',
              canSend
                ? 'bg-[#C8A26A] hover:bg-[#D8B886] text-[#111214] cursor-pointer'
                : 'bg-[#1E2128] text-[#8C9099]/40 cursor-not-allowed'
            )}
          >
            <ArrowUp size={18} strokeWidth={2.25} />
          </button>
        </div>
      </div>

      <div className="mt-3 text-center space-y-1 font-sans">
        <p className="text-[11px] text-[#8C9099] leading-snug">
          One-time chat: what you say is not saved once you leave. Do not enter personal, confidential, or sensitive information (processed via Google Gemini free tier).
        </p>
        <div className="flex items-center justify-center gap-3 text-[11px] text-[#8C9099]">
          <button
            type="button"
            onClick={() => onOpenLegal('privacy')}
            className="hover:text-[#EAE4DA] underline underline-offset-2 transition-colors cursor-pointer"
          >
            Privacy Policy
          </button>
          <span className="text-[#8C9099]/40">•</span>
          <button
            type="button"
            onClick={() => onOpenLegal('terms')}
            className="hover:text-[#EAE4DA] underline underline-offset-2 transition-colors cursor-pointer"
          >
            Terms of Use
          </button>
        </div>
      </div>
    </div>
  );
}
