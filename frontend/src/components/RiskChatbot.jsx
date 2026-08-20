import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { sendChatMessage, getChatHistory } from '../api';

export default function RiskChatbot({ jobId, mediaType, riskScore, isOpen, onClose }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [conversationId, setConversationId] = useState(null);
  const [isEscalated, setIsEscalated] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      loadHistory();
    }
  }, [isOpen, jobId]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const loadHistory = async () => {
    try {
      const res = await getChatHistory(jobId);
      if (res.data && res.data.length > 0) {
        setConversationId(res.data[0].conversation_id);
        const history = res.data.map(m => ({
          role: m.role,
          text: m.text,
          escalated: m.escalated
        }));
        setMessages(history);
        
        // Check if any message is escalated to disable input
        if (history.some(m => m.escalated)) {
          setIsEscalated(true);
        }
      } else {
        // Initial greeting
        setMessages([{
          role: 'model',
          text: 'Hello. I understand receiving this result can be stressful. To help me understand your situation and give you the right advice, could you briefly tell me:\n\n1. How are you connected to this media or the people in it?\n2. How did you receive this file?\n3. Do you know if it has been shared publicly or with anyone else?',
          escalated: false
        }]);
      }
    } catch (err) {
      console.error('Failed to load chat history', err);
    }
  };

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!input.trim() || isEscalated || loading) return;

    const userText = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userText, escalated: false }]);
    setLoading(true);

    try {
      const reqData = {
        conversation_id: conversationId,
        detection_job_id: jobId,
        message: userText
      };
      const res = await sendChatMessage(reqData);
      
      if (!conversationId && res.data.conversation_id) {
        setConversationId(res.data.conversation_id);
      }

      setMessages(prev => [...prev, {
        role: res.data.role,
        text: res.data.text,
        escalated: res.data.escalated
      }]);

      if (res.data.escalated) {
        setIsEscalated(true);
      }
    } catch (err) {
      console.error(err);
      setMessages(prev => [...prev, {
        role: 'model',
        text: 'Sorry, I am having trouble connecting right now. Please try again.',
        escalated: false
      }]);
    } finally {
      setLoading(false);
    }
  };

  const renderTextWithLinks = (text) => {
    if (!text) return null;
    
    // First split by our special action button
    const actionParts = text.split(/\[ACTION:FILE_REPORT\]/g);
    
    return actionParts.map((actionPart, actionIdx) => {
      // Then split by standard URLs inside each text part
      const urlRegex = /(https?:\/\/[^\s]+)/g;
      const parts = actionPart.split(urlRegex);
      
      const renderedText = parts.map((part, i) => {
        if (part.match(urlRegex)) {
          return <a key={i} href={part} target="_blank" rel="noopener noreferrer" className="text-secondary-container underline break-all">{part}</a>;
        }
        return <span key={i}>{part}</span>;
      });

      // If this is not the last chunk, it means we split exactly where [ACTION:FILE_REPORT] was, so append the button
      if (actionIdx < actionParts.length - 1) {
        return (
          <React.Fragment key={actionIdx}>
            {renderedText}
            <div className="my-4">
              <a href="https://cybercrime.gov.in/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-secondary-container text-surface-deep font-label-caps text-xs font-bold tracking-wider px-6 py-3 rounded-xl hover:bg-white transition-colors shadow-[0_0_20px_rgba(144,239,239,0.3)]">
                <span className="material-symbols-outlined text-lg">gavel</span>
                FILE OFFICIAL REPORT
              </a>
            </div>
          </React.Fragment>
        );
      }
      return <React.Fragment key={actionIdx}>{renderedText}</React.Fragment>;
    });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[100]"
          />
          <motion.div 
            initial={{ opacity: 0, y: '100%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '100%' }}
            className="fixed right-0 md:right-8 bottom-0 md:bottom-8 w-full md:w-[400px] h-[80vh] md:h-[600px] glass-panel border border-white/20 rounded-t-3xl md:rounded-3xl z-[101] flex flex-col shadow-2xl overflow-hidden bg-surface-deep/95"
          >
            {/* Header */}
            <div className="flex justify-between items-center p-4 border-b border-white/10 bg-white/5">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-secondary-container">security</span>
                <h3 className="font-headline-sm font-semibold text-white">Risk Support Chat</h3>
              </div>
              <button onClick={onClose} className="text-white/50 hover:text-white transition-colors">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            {/* Messages */}
            <div className="flex-grow overflow-y-auto p-4 space-y-4">
              {messages.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`
                    max-w-[85%] rounded-2xl p-4 text-sm font-body-sm shadow-md
                    ${msg.role === 'user' 
                      ? 'bg-secondary-container text-surface-deep rounded-br-sm' 
                      : msg.escalated 
                        ? 'bg-status-risk-high/20 border border-status-risk-high/50 text-white rounded-bl-sm' 
                        : 'bg-white/10 text-white rounded-bl-sm border border-white/5'}
                  `}>
                    {msg.escalated && (
                      <div className="flex items-center gap-2 mb-2 text-status-risk-high font-label-caps text-[10px] tracking-wider">
                        <span className="material-symbols-outlined text-sm">warning</span>
                        SAFETY ALERT
                      </div>
                    )}
                    <p className="whitespace-pre-wrap leading-relaxed">{renderTextWithLinks(msg.text)}</p>
                  </div>
                </div>
              ))}
              {loading && (
                <div className="flex justify-start">
                  <div className="bg-white/10 text-white/50 rounded-2xl rounded-bl-sm p-4 text-sm flex items-center gap-2 border border-white/5">
                    <span className="material-symbols-outlined animate-spin text-sm">sync</span>
                    Generating reply...
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Form */}
            <div className="p-4 border-t border-white/10 bg-black/20">
              {isEscalated ? (
                <div className="text-center p-3 text-status-risk-high font-label-caps text-xs tracking-wider border border-status-risk-high/20 rounded-xl bg-status-risk-high/5">
                  Chat disabled due to safety escalation. Please use the official channels provided above.
                </div>
              ) : (
                <form onSubmit={sendMessage} className="relative">
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Type your message..."
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-4 pr-12 text-white font-body-sm focus:outline-none focus:border-secondary-container transition-colors"
                    disabled={loading}
                  />
                  <button 
                    type="submit" 
                    disabled={!input.trim() || loading}
                    className="absolute right-2 top-1/2 transform -translate-y-1/2 w-8 h-8 flex items-center justify-center rounded-lg bg-secondary-container text-surface-deep disabled:opacity-50 disabled:bg-white/10 disabled:text-white/30 transition-colors"
                  >
                    <span className="material-symbols-outlined text-sm font-bold">send</span>
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
