import { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, MapPin, Sparkles, Loader2 } from 'lucide-react';
import styles from './AiAssistantPage.module.css';

const INITIAL_MESSAGES = [
  { type: 'ai', text: 'As-salamu alaykum! I am your HalalFinder AI Assistant. I can help you find the best halal restaurants, suggest travel itineraries, or check halal certification statuses. How can I help you today?' },
];

const SUGGESTIONS = [
  "Find fine-dining halal restaurants in London",
  "Is there any halal Korean BBQ in Paris?",
  "Suggest a 3-day halal food itinerary for Istanbul",
  "What does HMC certification mean?",
];

export default function AiAssistantPage() {
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSend = (text) => {
    if (!text.trim()) return;
    
    const userMsg = { type: 'user', text };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    // Mock AI response
    setTimeout(() => {
      let reply = "I can certainly help with that! However, my connection to the backend database is currently being established. Once connected, I'll be able to pull real-time data to give you personalized halal recommendations.";
      
      if (text.toLowerCase().includes('london')) {
        reply = "London has an incredible halal food scene! For fine dining, I highly recommend 'The Great Chase' in Islington, which is fully halal and alcohol-free. If you're looking for Turkish, 'Istanbul Grill' is a verified favourite among our users.";
      }
      
      setMessages(prev => [...prev, { type: 'ai', text: reply }]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <div className={styles.page}>
      <div className={styles.chatContainer}>
        {/* Header */}
        <div className={styles.header}>
          <div className={styles.botIcon}><Bot size={24} /></div>
          <div>
            <h1 className={styles.title}>HalalFinder AI <Sparkles size={16} className={styles.sparkle} /></h1>
            <p className={styles.subtitle}>Your personal guide to global halal cuisine</p>
          </div>
        </div>

        {/* Messages */}
        <div className={styles.messagesArea}>
          {messages.map((msg, i) => (
            <div key={i} className={`${styles.messageWrapper} ${styles[msg.type]}`}>
              <div className={styles.messageAvatar}>
                {msg.type === 'ai' ? <Bot size={20} /> : <User size={20} />}
              </div>
              <div className={styles.messageContent}>
                <p>{msg.text}</p>
              </div>
            </div>
          ))}
          {isTyping && (
            <div className={`${styles.messageWrapper} ${styles.ai}`}>
              <div className={styles.messageAvatar}><Bot size={20} /></div>
              <div className={styles.messageContent}>
                <div className={styles.typingIndicator}>
                  <span></span><span></span><span></span>
                </div>
              </div>
            </div>
          )}
          <div ref={endRef} />
        </div>

        {/* Suggestions */}
        {messages.length === 1 && (
          <div className={styles.suggestions}>
            {SUGGESTIONS.map((sug, i) => (
              <button key={i} className={styles.suggestionBtn} onClick={() => handleSend(sug)}>
                {sug}
              </button>
            ))}
          </div>
        )}

        {/* Input */}
        <div className={styles.inputArea}>
          <form 
            className={styles.inputForm}
            onSubmit={(e) => { e.preventDefault(); handleSend(input); }}
          >
            <input
              type="text"
              placeholder="Ask anything about halal food..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className={styles.input}
            />
            <button type="submit" className={styles.sendBtn} disabled={!input.trim() || isTyping}>
              <Send size={18} />
            </button>
          </form>
          <div className={styles.footerText}>
            AI recommendations are based on our database of verified halal restaurants.
          </div>
        </div>
      </div>
    </div>
  );
}
