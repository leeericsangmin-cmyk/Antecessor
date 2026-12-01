/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useRef, useEffect, useCallback } from 'react';
import { ArrowLeft } from 'lucide-react';
import { Message, Character } from './types';
import ChatMessage from './components/ChatMessage';
import ChatInput from './components/ChatInput';
import CharacterSelection from './components/CharacterSelection';
import LandingPage from './components/LandingPage';
import LegalModal, { LegalTab } from './components/LegalModal';
import PWAInstructionsModal from './components/PWAInstructionsModal';
import ServiceUnavailableScreen from './components/ServiceUnavailableScreen';
import SanctumBackdrop from './components/SanctumBackdrop';
import OracleTalisman from './components/OracleTalisman';
import { useAppAvailability } from './hooks/useAppAvailability';
import { motion, AnimatePresence } from 'motion/react';

const CHAT_REQUEST_TIMEOUT_MS = 28_000;

export default function App() {
  const [hasEntered, setHasEntered] = useState(false);
  const [selectedCharacter, setSelectedCharacter] = useState<Character | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [legalTab, setLegalTab] = useState<LegalTab | null>(null);
  const [showInstallGuide, setShowInstallGuide] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const isSendingRef = useRef(false);
  const activeChatAbortRef = useRef<AbortController | null>(null);

  const clearSessionState = useCallback(() => {
    activeChatAbortRef.current?.abort();
    activeChatAbortRef.current = null;
    isSendingRef.current = false;
    setIsLoading(false);
    setMessages([]);
    setSelectedCharacter(null);
    setHasEntered(false);
    setLegalTab(null);
    setShowInstallGuide(false);
  }, []);

  const {
    availability,
    unavailableMessage,
    isRechecking,
    recheck,
    markDisabled,
  } = useAppAvailability(clearSessionState);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Initial greeting when character is selected
  useEffect(() => {
    if (selectedCharacter && messages.length === 0) {
      setMessages([
        {
          id: 'welcome',
          role: 'model',
          content: selectedCharacter.welcomeMessage,
          timestamp: Date.now(),
        },
      ]);
    }
  }, [selectedCharacter]);

  const handleSend = async (content: string) => {
    if (!selectedCharacter || isLoading || isSendingRef.current) return;

    isSendingRef.current = true;
    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content,
      timestamp: Date.now(),
    };

    const outgoingMessages = messages.concat(userMessage).map((m) => ({
      role: m.role,
      content: m.content,
    }));

    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);

    const controller = new AbortController();
    activeChatAbortRef.current = controller;
    let didTimeout = false;
    const timeoutId = window.setTimeout(() => {
      didTimeout = true;
      controller.abort();
    }, CHAT_REQUEST_TIMEOUT_MS);

    try {
      const response = await fetch('./api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        signal: controller.signal,
        body: JSON.stringify({
          characterId: selectedCharacter.id,
          messages: outgoingMessages,
        }),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        if (response.status === 503 && data?.disabled) {
          markDisabled(data?.error);
          return;
        }
        const errorText =
          response.status === 429 ||
          response.status === 503 ||
          response.status === 504 ||
          response.status === 400
            ? data?.error || 'Request could not be completed.'
            : 'I fear a communications blackout has occurred. The fog of war is thick indeed.';
        setMessages((prev) => [
          ...prev,
          {
            id: (Date.now() + 1).toString(),
            role: 'model',
            content: errorText,
            timestamp: Date.now(),
          },
        ]);
        return;
      }

      const modelContent =
        data.text || 'My apologies, the telegraph seems to have failed us. Pray, repeat your message.';

      const modelMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        content: modelContent,
        timestamp: Date.now(),
      };

      setMessages((prev) => [...prev, modelMessage]);
    } catch (error) {
      const isAbortError =
        (error instanceof DOMException || error instanceof Error) &&
        error.name === 'AbortError';

      if (isAbortError && !didTimeout) {
        return;
      }

      if (isAbortError && didTimeout) {
        console.warn('Chat request timed out after 28 seconds.');
        setMessages((prev) => [
          ...prev,
          {
            id: (Date.now() + 1).toString(),
            role: 'model',
            content:
              'Pray pardon the delay—my dispatch took too long to arrive. Please send your message again.',
            timestamp: Date.now(),
          },
        ]);
        return;
      }

      console.error('Unable to reach figure:', error);
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        content: 'I fear a communications blackout has occurred. The fog of war is thick indeed.',
        timestamp: Date.now(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      window.clearTimeout(timeoutId);
      if (activeChatAbortRef.current === controller) {
        activeChatAbortRef.current = null;
      }
      isSendingRef.current = false;
      setIsLoading(false);
    }
  };

  const handleSelectCharacter = (character: Character) => {
    setMessages([]);
    setSelectedCharacter(character);
  };

  const handleLeaveChat = () => {
    activeChatAbortRef.current?.abort();
    activeChatAbortRef.current = null;
    isSendingRef.current = false;
    setIsLoading(false);
    setMessages([]);
    setSelectedCharacter(null);
  };

  if (availability === 'checking') {
    return (
      <div className="min-h-screen bg-[#111214] flex items-center justify-center relative overflow-hidden">
        <SanctumBackdrop />
        <div className="relative z-10 flex flex-col items-center gap-4">
          <OracleTalisman size="md" pulse />
        </div>
      </div>
    );
  }

  if (availability === 'unavailable') {
    return (
      <ServiceUnavailableScreen
        message={unavailableMessage}
        isChecking={isRechecking}
        onRetry={() => {
          void recheck();
        }}
      />
    );
  }

  if (!hasEntered) {
    return (
      <>
        <LandingPage
          onStart={() => setHasEntered(true)}
          onOpenInstallGuide={() => setShowInstallGuide(true)}
          onOpenLegal={setLegalTab}
        />
        <PWAInstructionsModal
          isOpen={showInstallGuide}
          onClose={() => setShowInstallGuide(false)}
        />
        <LegalModal activeTab={legalTab} onSelectTab={setLegalTab} onClose={() => setLegalTab(null)} />
      </>
    );
  }

  if (!selectedCharacter) {
    return (
      <>
        <CharacterSelection
          onSelect={handleSelectCharacter}
          onBack={() => setHasEntered(false)}
          onOpenLegal={setLegalTab}
        />
        <LegalModal activeTab={legalTab} onSelectTab={setLegalTab} onClose={() => setLegalTab(null)} />
      </>
    );
  }

  const nameParts = selectedCharacter.name.split(' ');
  const firstName = nameParts[0];
  const restName = nameParts.slice(1).join(' ');

  return (
    <div className="flex h-screen bg-[#111214] text-[#EAE4DA] overflow-hidden selection:bg-[#C8A26A]/20 selection:text-[#EAE4DA] relative">
      <SanctumBackdrop />

      <main className="flex-1 flex flex-col relative z-10 min-w-0">
        {/* Chat Header */}
        <header className="h-16 flex items-center justify-between px-6 border-b border-[#C8A26A]/15 bg-[#111214]/85 backdrop-blur-xl sticky top-0 z-20">
          <div className="flex items-center gap-3 min-w-0">
            <span className="font-editorial text-lg sm:text-xl font-medium tracking-tight text-[#EAE4DA] truncate">
              {firstName}{' '}
              {restName && <span className="text-[#C8A26A]">{restName}</span>}
            </span>
            <span className="hidden sm:inline text-[#8C9099]/50 select-none">·</span>
            <span className="hidden sm:inline font-sans text-xs font-medium text-[#8C9099] truncate">
              {selectedCharacter.title}
            </span>
          </div>

          <div className="flex items-center gap-2 flex-shrink-0">
            <button
              type="button"
              onClick={handleLeaveChat}
              aria-label="Back to figure selection"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#16181D]/80 hover:bg-[#1E2128] border border-[#C8A26A]/25 hover:border-[#C8A26A]/50 font-sans text-xs font-medium text-[#D8B886] hover:text-[#EAE4DA] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A26A]/60 cursor-pointer"
            >
              <ArrowLeft size={14} />
              <span>Back</span>
            </button>
          </div>
        </header>

        {/* Quiet AI Simulation Notice */}
        <div className="px-6 py-2 bg-[#14161B]/75 border-b border-[#C8A26A]/10 text-center">
          <p className="font-sans text-[11px] text-[#8C9099]">
            One-time AI historical simulation (not the real person or an official estate). Nothing you say is saved once you leave this chat, and responses may not be historically accurate.
          </p>
        </div>

        {/* Chat Content */}
        <div className="flex-1 overflow-y-auto overflow-x-hidden pt-8">
          <div className="max-w-3xl mx-auto w-full px-6">
            <AnimatePresence initial={false}>
              {messages.map((message) => (
                <ChatMessage
                  key={message.id}
                  message={message}
                  characterName={selectedCharacter.name}
                />
              ))}
            </AnimatePresence>

            {/* Approachable Typing Indicator */}
            {isLoading && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex items-center gap-4 mb-10"
              >
                <div className="flex-shrink-0">
                  <OracleTalisman size="sm" pulse />
                </div>

                <div className="flex items-center gap-2.5 pt-0.5" aria-label="Thinking">
                  <div className="flex items-center gap-1.5">
                    {[0, 0.25, 0.5].map((delay, i) => (
                      <motion.span
                        key={i}
                        animate={{
                          y: [0, -3, 0],
                          opacity: [0.35, 0.95, 0.35],
                        }}
                        transition={{
                          duration: 1.4,
                          repeat: Infinity,
                          delay,
                          ease: 'easeInOut',
                        }}
                        className="w-1.5 h-1.5 rounded-full bg-[#C8A26A]"
                      />
                    ))}
                  </div>
                  <span className="font-sans text-xs text-[#8C9099]">
                    Thinking…
                  </span>
                </div>
              </motion.div>
            )}
            <div ref={messagesEndRef} className="h-4" />
          </div>
        </div>

        {/* Chat Input */}
        <div className="bg-gradient-to-t from-[#111214] via-[#111214]/90 to-transparent pt-6 sticky bottom-0 z-20">
          <ChatInput
            onSend={handleSend}
            onOpenLegal={setLegalTab}
            placeholder={selectedCharacter.inputPlaceholder}
            disabled={isLoading}
          />
        </div>
      </main>

      <LegalModal activeTab={legalTab} onSelectTab={setLegalTab} onClose={() => setLegalTab(null)} />
    </div>
  );
}
