import React, { useState, useEffect } from 'react';
import { useChat } from '@/hooks/useChat';
import { ChatWindow } from './chat/ChatWindow';
import { ChatInput } from './chat/ChatInput';
import { Bot, X, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { config } from '@/config';

interface LegalBotWidgetProps {
    webhookUrl?: string;
    clientId: string;
}

const PROMPTS = ["¿Te despidieron?", "Consulta gratuita", "¿Problemas en el trabajo?"];

export const LegalBotWidget: React.FC<LegalBotWidgetProps> = ({ webhookUrl, clientId }) => {
    const finalWebhookUrl = webhookUrl || config.chatbot.webhookUrl;
    const { messages, isLoading, sendMessage, isOpen, setIsOpen, clearHistory } = useChat({ webhookUrl: finalWebhookUrl, clientId });
    const { ui } = config.chatbot;
    
    const [promptIndex, setPromptIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setPromptIndex((prev) => (prev + 1) % PROMPTS.length);
        }, 5000);
        return () => clearInterval(interval);
    }, []);

    return (
        <>
            {/* Toggle Button & Rotating Prompts */}
            <AnimatePresence>
                {!isOpen && (
                    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-4">
                        {/* Rotating Prompt Bubble */}
                        <motion.div 
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 20 }}
                            className="hidden md:block bg-white text-black px-4 py-2 rounded-lg shadow-lg font-medium text-sm relative"
                        >
                            <AnimatePresence mode="wait">
                                <motion.span
                                    key={promptIndex}
                                    initial={{ opacity: 0, y: 5 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -5 }}
                                    className="block"
                                >
                                    {PROMPTS[promptIndex]}
                                </motion.span>
                            </AnimatePresence>
                            {/* Triangle pointer */}
                            <div className="absolute top-1/2 -right-2 -translate-y-1/2 w-0 h-0 border-t-[6px] border-t-transparent border-l-[8px] border-l-white border-b-[6px] border-b-transparent"></div>
                        </motion.div>

                        <motion.button
                            initial={{ scale: 0, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0, opacity: 0 }}
                            onClick={() => setIsOpen(true)}
                            className={`p-4 ${ui.primaryColor} text-black rounded-full shadow-lg shadow-[#C6A87C]/20 transition-all duration-300 group`}
                        >
                            <Bot size={28} className="group-hover:scale-110 transition-transform" />
                            {messages.length > 1 && (
                                <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full border-2 border-zinc-900"></span>
                            )}
                        </motion.button>
                    </div>
                )}
            </AnimatePresence>

            {/* Chat Window */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                        className="fixed inset-0 z-[100] md:inset-auto md:bottom-6 md:right-6 w-full h-full md:w-[400px] md:h-[600px] md:max-h-[80vh] flex flex-col bg-[#0a0a0a] border border-[#C6A87C]/20 md:rounded-2xl shadow-2xl overflow-hidden"
                    >
                        {/* Header */}
                        <div className="p-4 border-b border-white/10 bg-[#0a0a0a]/90 backdrop-blur-md flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="relative">
                                    <div className={`w-10 h-10 rounded-full bg-[#C6A87C] flex items-center justify-center shadow-lg`}>
                                        <Bot size={20} className="text-black" />
                                    </div>
                                    <span className={`absolute bottom-0 right-0 w-3 h-3 ${ui.accentColor} border-2 border-zinc-900 rounded-full`}></span>
                                </div>
                                <div>
                                    <h3 className="font-bold text-white text-sm">{ui.title}</h3>
                                    <p className="text-xs text-[#C6A87C]">{ui.subtitle}</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-1">
                                <button onClick={clearHistory} className="p-2 text-zinc-400 hover:text-red-400 hover:bg-white/5 rounded-lg transition-colors">
                                    <Trash2 size={16} />
                                </button>
                                <button onClick={() => setIsOpen(false)} className="p-2 text-zinc-400 hover:text-white hover:bg-white/5 rounded-lg transition-colors">
                                    <X size={20} />
                                </button>
                            </div>
                        </div>

                        <ChatWindow messages={messages} isLoading={isLoading} />
                        <ChatInput onSend={sendMessage} isLoading={isLoading} />

                        <div className="px-4 py-2 bg-black/40 text-[10px] text-center text-zinc-600">
                            {ui.footerText}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};
