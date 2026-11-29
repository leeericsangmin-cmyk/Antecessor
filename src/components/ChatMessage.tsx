import { User } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { Message } from '@/src/types';
import ReactMarkdown from 'react-markdown';
import { motion } from 'motion/react';
import OracleTalisman from './OracleTalisman';

interface ChatMessageProps {
  message: Message;
  characterName: string;
}

export default function ChatMessage({ message, characterName }: ChatMessageProps) {
  const isModel = message.role === 'model';

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
      className="flex w-full mb-9 justify-start"
    >
      <div className="flex gap-4 w-full">
        {isModel ? (
          <div className="flex-shrink-0 pt-0.5">
            <OracleTalisman size="sm" pulse={false} />
          </div>
        ) : (
          <div className="flex-shrink-0 w-9 h-9 rounded-full bg-[#191C22] border border-[#C8A26A]/20 flex items-center justify-center text-[#8C9099]">
            <User size={15} />
          </div>
        )}

        <div className="flex-1 pt-0.5 space-y-1.5 min-w-0">
          <div className="flex items-center gap-2.5 flex-wrap">
            <span
              className={cn(
                'font-sans text-xs font-semibold tracking-wide',
                isModel ? 'text-[#C8A26A]' : 'text-[#8C9099]'
              )}
            >
              {isModel ? characterName : 'You'}
            </span>
            <span className="font-sans text-[11px] text-[#8C9099]/75 tabular-nums">
              {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </span>
          </div>

          <div
            className={cn(
              'font-sans text-[15px] sm:text-base',
              isModel ? 'text-[#EAE4DA]' : 'text-[#D4CCC0]'
            )}
          >
            <div className="markdown-body">
              <ReactMarkdown>{message.content}</ReactMarkdown>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
