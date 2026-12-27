import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
} from 'react';
import {
  AlertCircle,
  ArrowRight,
  Compass,
  Loader2,
  MessageSquareText,
  Minus,
  RotateCcw,
  Send,
  ShieldCheck,
  X,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { MAX_HISTORY_TURNS, MAX_MESSAGE_LENGTH } from '../../guide/security';
import type {
  GuideApiErrorResponse,
  GuideApiRequest,
  GuideApiSuccessResponse,
  GuideChatTurn,
  GuideLink,
} from '../../guide/types';
import type { Language, PageRoute } from '../../types/civic';
import { GuideMessageContent } from './GuideMessageContent';
import { GUIDE_STRINGS } from './guideStrings';

interface HamroButwalGuideProps {
  lang: Language;
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
  onOpenProvider: (providerSlug: string) => void;
  onOpenService: (providerSlug: string, serviceSlug: string) => void;
  onOpenReport: () => void;
  onOpenTrack: () => void;
}

interface UiMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  links?: GuideLink[];
  suggestedFollowUps?: string[];
  inScope?: boolean;
  isWelcome?: boolean;
  isError?: boolean;
  retryQuestion?: string;
}

function createWelcomeMessage(lang: Language): UiMessage {
  return {
    id: 'welcome',
    role: 'assistant',
    text: GUIDE_STRINGS[lang].welcomeMessage,
    isWelcome: true,
    inScope: true,
  };
}

export function HamroButwalGuide({
  lang,
  currentRoute,
  onNavigate,
  onOpenProvider,
  onOpenService,
  onOpenReport,
  onOpenTrack,
}: HamroButwalGuideProps) {
  const { status } = useAuth();
  const strings = GUIDE_STRINGS[lang];
  const isSignedIn = status === 'authenticated';

  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<UiMessage[]>(() => [createWelcomeMessage(lang)]);

  const launcherRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const endRef = useRef<HTMLDivElement>(null);
  const abortRef = useRef<AbortController | null>(null);

  // Keep welcome text aligned when the user toggles EN / NE and no conversation has started
  useEffect(() => {
    setMessages((prev) => {
      if (prev.length === 1 && prev[0].isWelcome) {
        return [createWelcomeMessage(lang)];
      }
      return prev;
    });
  }, [lang]);

  // Focus input when opened
  useEffect(() => {
    if (isOpen && !isMinimized) {
      const id = window.setTimeout(() => inputRef.current?.focus(), 60);
      return () => window.clearTimeout(id);
    }
    return undefined;
  }, [isOpen, isMinimized]);

  // Auto-scroll to latest message
  useEffect(() => {
    if (isOpen && !isMinimized) {
      endRef.current?.scrollIntoView({ behavior: 'auto', block: 'end' });
    }
  }, [messages, loading, isOpen, isMinimized]);

  // Abort pending request on unmount
  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  const handleClose = useCallback(() => {
    setIsOpen(false);
    setIsMinimized(false);
    window.setTimeout(() => launcherRef.current?.focus(), 20);
  }, []);

  const handleMinimize = useCallback(() => {
    setIsMinimized(true);
    window.setTimeout(() => launcherRef.current?.focus(), 20);
  }, []);

  const handleReset = useCallback(() => {
    abortRef.current?.abort();
    setLoading(false);
    setInputValue('');
    setMessages([createWelcomeMessage(lang)]);
    window.setTimeout(() => inputRef.current?.focus(), 20);
  }, [lang]);

  const handleEscape = useCallback(
    (e: KeyboardEvent<HTMLElement>) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        handleMinimize();
      }
    },
    [handleMinimize]
  );

  const handleNavigateLink = useCallback(
    (link: GuideLink) => {
      if (link.route === 'service-detail' && link.providerSlug && link.serviceSlug) {
        onOpenService(link.providerSlug, link.serviceSlug);
      } else if (link.route === 'provider-detail' && link.providerSlug) {
        onOpenProvider(link.providerSlug);
      } else {
        onNavigate(link.route);
      }
      // On narrow mobile screens, minimize so the newly navigated page is immediately visible
      if (window.innerWidth < 640) {
        setIsMinimized(true);
      }
    },
    [onNavigate, onOpenProvider, onOpenService]
  );

  const sendQuestion = useCallback(
    async (rawQuestion: string, options?: { isRetry?: boolean }) => {
      const trimmed = rawQuestion.trim();
      if (!trimmed || loading) return;

      const question = trimmed.slice(0, MAX_MESSAGE_LENGTH);

      // Build compact prior history from non-error, non-welcome turns
      const priorHistory: GuideChatTurn[] = messages
        .filter((m) => !m.isWelcome && !m.isError)
        .slice(-MAX_HISTORY_TURNS)
        .map((m) => ({ role: m.role, text: m.text }));

      if (!options?.isRetry) {
        setMessages((prev) => [
          ...prev,
          {
            id: `u-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            role: 'user',
            text: question,
          },
        ]);
        setInputValue('');
      } else {
        // Remove the error bubble being retried
        setMessages((prev) => prev.filter((m) => !(m.isError && m.retryQuestion === question)));
      }

      setLoading(true);
      abortRef.current?.abort();
      const controller = new AbortController();
      abortRef.current = controller;
      let timedOut = false;
      const timeoutId = window.setTimeout(() => {
        timedOut = true;
        controller.abort();
      }, 22_000);

      const payload: GuideApiRequest = {
        message: question,
        history: priorHistory,
        lang,
        currentRoute,
        hasAccountSession: isSignedIn,
      };

      try {
        const res = await fetch('/api/guide', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify(payload),
          signal: controller.signal,
        });

        const contentType = res.headers.get('content-type') ?? '';
        const isJson = contentType.toLowerCase().includes('application/json');
        const data = isJson
          ? ((await res.json().catch(() => null)) as
              | GuideApiSuccessResponse
              | GuideApiErrorResponse
              | null)
          : null;

        if (!res.ok) {
          let errMessage: string;
          if (data && 'error' in data && typeof data.error === 'string' && data.error.trim()) {
            errMessage = data.error;
          } else if (res.status === 404 || res.status === 405 || !isJson) {
            errMessage =
              res.status === 504 ? strings.timeoutError : strings.endpointUnavailable;
          } else if (res.status === 429) {
            errMessage = strings.rateLimitedPrefix;
          } else if (res.status === 504) {
            errMessage = strings.timeoutError;
          } else if (res.status >= 500) {
            errMessage = strings.serverError;
          } else {
            errMessage = strings.invalidResponseError;
          }

          setMessages((prev) => [
            ...prev,
            {
              id: `e-${Date.now()}`,
              role: 'assistant',
              text: errMessage,
              isError: true,
              retryQuestion: question,
            },
          ]);
          return;
        }

        if (!isJson) {
          setMessages((prev) => [
            ...prev,
            {
              id: `e-${Date.now()}`,
              role: 'assistant',
              text: strings.endpointUnavailable,
              isError: true,
              retryQuestion: question,
            },
          ]);
          return;
        }

        if (!data || !('reply' in data) || typeof data.reply !== 'string' || !data.reply.trim()) {
          setMessages((prev) => [
            ...prev,
            {
              id: `e-${Date.now()}`,
              role: 'assistant',
              text: strings.invalidResponseError,
              isError: true,
              retryQuestion: question,
            },
          ]);
          return;
        }

        setMessages((prev) => [
          ...prev,
          {
            id: `a-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            role: 'assistant',
            text: data.reply,
            links: Array.isArray(data.links) ? data.links : [],
            suggestedFollowUps: Array.isArray(data.suggestedFollowUps)
              ? data.suggestedFollowUps
              : [],
            inScope: data.inScope !== false,
          },
        ]);
      } catch (err) {
        if ((err as { name?: string } | null)?.name === 'AbortError') {
          if (timedOut) {
            setMessages((prev) => [
              ...prev,
              {
                id: `e-${Date.now()}`,
                role: 'assistant',
                text: strings.timeoutError,
                isError: true,
                retryQuestion: question,
              },
            ]);
          }
          return;
        }
        setMessages((prev) => [
          ...prev,
          {
            id: `e-${Date.now()}`,
            role: 'assistant',
            text: strings.networkError,
            isError: true,
            retryQuestion: question,
          },
        ]);
      } finally {
        window.clearTimeout(timeoutId);
        setLoading(false);
      }
    },
    [
      currentRoute,
      isSignedIn,
      lang,
      loading,
      messages,
      strings.endpointUnavailable,
      strings.invalidResponseError,
      strings.networkError,
      strings.rateLimitedPrefix,
      strings.serverError,
      strings.timeoutError,
    ]
  );

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void sendQuestion(inputValue);
  };

  const handleTextareaKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      void sendQuestion(inputValue);
    }
  };

  const showInitialSuggestions = messages.length === 1 && messages[0].isWelcome && !loading;

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40 flex flex-col items-end gap-2.5 max-w-[calc(100vw-2rem)] pb-[env(safe-area-inset-bottom)]">
      {/* Expanded Chat Panel */}
      {isOpen && !isMinimized && (
        <section
          role="dialog"
          aria-modal="false"
          aria-label={strings.title}
          onKeyDown={handleEscape}
          className="fixed inset-x-2 bottom-2 sm:static sm:inset-auto w-auto sm:w-[390px] md:w-[410px] h-[min(86dvh,640px)] sm:h-[min(78vh,620px)] flex flex-col bg-white border border-[#DCE2EA] rounded-2xl shadow-2xl overflow-hidden"
        >
          {/* Red-and-white civic header */}
          <header className="shrink-0 bg-[#B91C1C] text-white px-3 sm:px-4 py-2.5 sm:py-3 flex items-center justify-between gap-2 border-b border-[#991B1B]">
            <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
              <span
                aria-hidden="true"
                className="w-7 h-7 sm:w-9 sm:h-9 rounded-lg sm:rounded-xl bg-white text-[#B91C1C] flex items-center justify-center shrink-0 shadow-sm"
              >
                <Compass className="w-4 h-4 sm:w-5 sm:h-5" />
              </span>
              <div className="min-w-0">
                <h2 className="font-display text-xs sm:text-[15px] font-bold leading-tight truncate text-white">
                  {strings.title}
                </h2>
                <p className="text-[11px] text-red-100 truncate leading-tight mt-0.5">
                  {strings.subtitle}
                </p>
              </div>
            </div>

            <div className="flex items-center shrink-0">
              <button
                type="button"
                onClick={handleReset}
                aria-label={strings.resetAria}
                title={strings.resetLabel}
                className="min-w-[30px] min-h-[36px] sm:min-w-[40px] sm:min-h-[40px] flex items-center justify-center rounded-lg text-white hover:bg-white/15 focus-visible:outline-white cursor-pointer transition-colors"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleMinimize}
                aria-label={strings.minimizeAria}
                className="min-w-[30px] min-h-[36px] sm:min-w-[40px] sm:min-h-[40px] flex items-center justify-center rounded-lg text-white hover:bg-white/15 focus-visible:outline-white cursor-pointer transition-colors"
              >
                <Minus className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleClose}
                aria-label={strings.closeAria}
                className="min-w-[30px] min-h-[36px] sm:min-w-[40px] sm:min-h-[40px] flex items-center justify-center rounded-lg text-white hover:bg-white/15 focus-visible:outline-white cursor-pointer transition-colors"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </header>

          {/* Session scope bar */}
          <div className="shrink-0 bg-[#FEF2F2] border-b border-[#FECACA] px-4 py-1.5 flex items-center gap-1.5 text-[11px] font-medium text-[#7F1D1D]">
            <ShieldCheck className="w-3.5 h-3.5 text-[#B91C1C] shrink-0" aria-hidden="true" />
            <span className="truncate">
              {isSignedIn ? strings.authBadgeSignedIn : strings.authBadgeGuest}
            </span>
          </div>

          {/* Scrollable message history */}
          <div
            role="log"
            aria-live="polite"
            aria-relevant="additions"
            aria-label={strings.title}
            className="flex-1 overflow-y-auto px-3.5 sm:px-4 py-4 space-y-4 bg-[#F8FAFC]"
          >
            {messages.map((msg) => {
              if (msg.role === 'user') {
                return (
                  <div key={msg.id} className="flex flex-col items-end">
                    <span className="sr-only">{strings.userLabel}</span>
                    <div className="max-w-[86%] rounded-2xl rounded-br-sm bg-[#B91C1C] text-white px-3.5 py-2.5 text-sm leading-relaxed shadow-sm break-words whitespace-pre-wrap">
                      {msg.text}
                    </div>
                  </div>
                );
              }

              if (msg.isError) {
                return (
                  <div key={msg.id} className="flex flex-col items-start gap-2">
                    <span className="sr-only">{strings.assistantLabel}</span>
                    <div
                      role="alert"
                      className="max-w-[94%] rounded-2xl rounded-bl-sm bg-white border border-[#FECACA] px-3.5 py-3 shadow-sm space-y-2.5"
                    >
                      <div className="flex items-start gap-2 text-sm text-[#7F1D1D]">
                        <AlertCircle
                          className="w-4 h-4 text-[#B91C1C] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <p className="leading-relaxed break-words">{msg.text}</p>
                      </div>
                      {msg.retryQuestion && (
                        <button
                          type="button"
                          onClick={() =>
                            void sendQuestion(msg.retryQuestion!, { isRetry: true })
                          }
                          className="min-h-[40px] px-3 text-xs font-semibold text-[#B91C1C] bg-[#FEF2F2] hover:bg-[#FEE2E2] border border-[#FECACA] rounded-lg inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                        >
                          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{strings.retryBtn}</span>
                        </button>
                      )}
                    </div>
                  </div>
                );
              }

              return (
                <div key={msg.id} className="flex flex-col items-start gap-2">
                  <span className="sr-only">{strings.assistantLabel}</span>
                  <div className="max-w-[94%] rounded-2xl rounded-bl-sm bg-white border border-[#DCE2EA] px-3.5 py-3 shadow-sm space-y-3">
                    {msg.inScope === false && (
                      <span className="inline-block text-[11px] font-semibold text-[#991B1B] bg-[#FEF2F2] border border-[#FECACA] rounded px-2 py-0.5">
                        {strings.outOfScopeBadge}
                      </span>
                    )}

                    <GuideMessageContent text={msg.text} />

                    {msg.links && msg.links.length > 0 && (
                      <div className="pt-2 border-t border-[#EEF2F6] space-y-1.5">
                        {msg.links.map((link) => (
                          <button
                            key={link.href}
                            type="button"
                            onClick={() => handleNavigateLink(link)}
                            className="w-full min-h-[44px] px-3 py-2 rounded-lg border border-[#FECACA] bg-[#FEF2F2] hover:bg-[#FEE2E2] text-left flex items-center justify-between gap-2 transition-colors cursor-pointer"
                          >
                            <div className="min-w-0">
                              <p className="text-xs font-bold text-[#991B1B] truncate">
                                {link.label}
                              </p>
                              <p className="text-[11px] text-[#526071] truncate">{link.href}</p>
                            </div>
                            <span className="shrink-0 inline-flex items-center gap-1 text-[11px] font-semibold text-[#B91C1C]">
                              <span>{strings.goToPage}</span>
                              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                            </span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  {msg.suggestedFollowUps && msg.suggestedFollowUps.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 max-w-[94%]">
                      <span className="sr-only">{strings.followUpHeading}</span>
                      {msg.suggestedFollowUps.map((q) => (
                        <button
                          key={q}
                          type="button"
                          disabled={loading}
                          onClick={() => void sendQuestion(q)}
                          className="min-h-[38px] px-3 py-1.5 rounded-lg bg-white hover:bg-[#FEF2F2] border border-[#DCE2EA] hover:border-[#FECACA] text-xs font-medium text-[#0F1E33] hover:text-[#991B1B] text-left transition-colors cursor-pointer disabled:opacity-50"
                        >
                          {q}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

            {/* Initial suggested questions */}
            {showInitialSuggestions && (
              <div className="space-y-2 pt-1">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-[#526071]">
                  {strings.suggestedHeading}
                </p>
                <div className="grid grid-cols-1 gap-1.5">
                  {strings.suggestedQuestions.map((question) => (
                    <button
                      key={question}
                      type="button"
                      onClick={() => void sendQuestion(question)}
                      className="min-h-[44px] w-full px-3 py-2 text-left text-xs font-semibold text-[#0F1E33] bg-white hover:bg-[#FEF2F2] hover:text-[#991B1B] border border-[#DCE2EA] hover:border-[#FECACA] rounded-xl flex items-center justify-between gap-2 transition-colors cursor-pointer"
                    >
                      <span>{question}</span>
                      <ArrowRight
                        className="w-3.5 h-3.5 text-[#B91C1C] shrink-0"
                        aria-hidden="true"
                      />
                    </button>
                  ))}
                </div>

                {/* Direct portal shortcut actions */}
                <div className="flex flex-wrap gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      if (window.innerWidth < 640) setIsMinimized(true);
                      onOpenReport();
                    }}
                    className="min-h-[44px] px-3 text-xs font-semibold text-[#B91C1C] bg-[#FEF2F2] hover:bg-[#FEE2E2] border border-[#FECACA] rounded-lg cursor-pointer transition-colors"
                  >
                    {strings.quickActions.openReportModal}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (window.innerWidth < 640) setIsMinimized(true);
                      onOpenTrack();
                    }}
                    className="min-h-[44px] px-3 text-xs font-semibold text-[#0F1E33] bg-white hover:bg-[#F1F5F9] border border-[#CBD5E1] rounded-lg cursor-pointer transition-colors"
                  >
                    {strings.quickActions.openTrackModal}
                  </button>
                </div>
              </div>
            )}

            {/* Loading indicator */}
            {loading && (
              <div
                role="status"
                aria-label={strings.typingLabel}
                className="flex items-center gap-2 max-w-[85%] rounded-2xl rounded-bl-sm bg-white border border-[#DCE2EA] px-3.5 py-2.5 shadow-sm text-xs font-medium text-[#526071]"
              >
                <Loader2
                  className="w-4 h-4 animate-spin text-[#B91C1C] shrink-0"
                  aria-hidden="true"
                />
                <span>{strings.typingLabel}</span>
              </div>
            )}

            <div ref={endRef} />
          </div>

          {/* Input composer */}
          <form
            onSubmit={handleSubmit}
            className="shrink-0 bg-white border-t border-[#DCE2EA] p-3 space-y-1.5"
          >
            <div className="flex items-end gap-2">
              <div className="flex-1 min-w-0">
                <label htmlFor="hb-guide-input" className="sr-only">
                  {strings.inputLabel}
                </label>
                <textarea
                  ref={inputRef}
                  id="hb-guide-input"
                  rows={1}
                  maxLength={MAX_MESSAGE_LENGTH}
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={handleTextareaKeyDown}
                  placeholder={strings.inputPlaceholder}
                  disabled={loading}
                  className="w-full min-h-[44px] max-h-[100px] px-3 py-2.5 text-sm text-[#0F172A] placeholder:text-[#64748B] bg-[#F8FAFC] focus:bg-white border border-[#CBD5E1] focus:border-[#B91C1C] rounded-xl outline-none resize-none leading-snug"
                />
              </div>
              <button
                type="submit"
                disabled={loading || !inputValue.trim()}
                aria-label={strings.sendAria}
                className="min-w-[44px] min-h-[44px] shrink-0 rounded-xl bg-[#B91C1C] hover:bg-[#991B1B] disabled:opacity-50 disabled:cursor-not-allowed text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
            <div className="flex items-center justify-between gap-2 text-[11px] text-[#526071] px-0.5">
              <span className="truncate">{strings.disclaimerNote}</span>
              {inputValue.length > MAX_MESSAGE_LENGTH - 120 && (
                <span className="font-mono tabular-nums shrink-0 text-[#991B1B]">
                  {inputValue.length}/{MAX_MESSAGE_LENGTH}
                </span>
              )}
            </div>
          </form>
        </section>
      )}

      {/* Floating Launcher Button (also serves as restore control when minimized) */}
      {(!isOpen || isMinimized) && (
        <button
          ref={launcherRef}
          type="button"
          onClick={() => {
            setIsOpen(true);
            setIsMinimized(false);
          }}
          aria-expanded={isOpen && !isMinimized}
          aria-label={isMinimized ? strings.minimizedHint : strings.launcherOpenAria}
          className="min-h-[48px] min-w-[48px] px-3.5 sm:px-4 rounded-full bg-[#B91C1C] hover:bg-[#991B1B] text-white border-2 border-white shadow-lg flex items-center justify-center gap-2 font-display text-sm font-bold tracking-tight transition-colors cursor-pointer"
        >
          <MessageSquareText className="w-5 h-5 shrink-0" aria-hidden="true" />
          <span className={isMinimized ? 'inline' : 'hidden sm:inline'}>
            {isMinimized ? strings.title : strings.launcherLabel}
          </span>
        </button>
      )}
    </div>
  );
}
