import { useState, useRef, useEffect } from 'react';
import { X, MessageCircle } from 'lucide-react';
import { generateGematriaAnalysis } from '@/lib/gematriaAnalysis';

interface Message {
  id: string;
  role: 'user' | 'bot';
  content: string;
  timestamp: Date;
}

interface TicketMasterBotProps {
  vitality: number;
  topRates: number[];
  allRates: number[];
  intention: string;
}

export default function TicketMasterBot({
  vitality,
  topRates,
  allRates,
  intention,
}: TicketMasterBotProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'bot',
      content: `Welcome to TicketMaster. I can help you understand your transmission. Your vitality is ${vitality}. Ask me about gematria, rates, or say "cipher" for a complete Hebrew breakdown.`,
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    const userInput = input;
    setInput('');
    setIsLoading(true);

    try {
      const lowerInput = userInput.toLowerCase();
      let botResponse = '';

      // Check if user is asking for gematria cipher
      if (
        lowerInput.includes('cipher') ||
        lowerInput.includes('gematria') ||
        lowerInput.includes('hebrew') ||
        lowerInput.includes('breakdown') ||
        lowerInput.includes('analyze')
      ) {
        // Generate complete gematria analysis
        botResponse = generateGematriaAnalysis(vitality, allRates);
      } else if (lowerInput.includes('vitality')) {
        botResponse = `Your General Vitality is ${vitality}. This represents the overall energetic resonance of your transmission. Ask for "cipher" to see the complete Hebrew gematria breakdown.`;
      } else if (lowerInput.includes('top 5') || lowerInput.includes('top rates')) {
        botResponse = `Your Top 5 Resonated Rates are: ${topRates.join(', ')}. These are your highest energetic frequencies. Ask for "cipher" for full gematria analysis.`;
      } else if (lowerInput.includes('intention')) {
        botResponse = `Your intention was: "${intention}". This intention shaped the generation of your 24 rates through the Grand Formula. Ask for "cipher" for complete analysis.`;
      } else {
        // Default response
        botResponse = `I can help you understand your transmission. Try asking about: vitality, top 5 rates, intention, or ask for a "cipher" for complete gematria analysis.`;
      }

      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'bot',
        content: botResponse,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      console.error('Bot error:', error);
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'bot',
        content: 'I encountered an error. Please try again.',
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Floating Chat Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-40 w-14 h-14 bg-black border-2 border-white rounded-full flex items-center justify-center hover:bg-gray-900 transition-colors"
        title="TicketMaster Bot"
      >
        <MessageCircle size={24} className="text-white" />
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 z-50 w-96 h-96 bg-white border-2 border-black rounded-lg shadow-lg flex flex-col">
          {/* Header */}
          <div className="bg-black text-white p-4 flex justify-between items-center border-b-2 border-black">
            <h3 className="font-mono font-bold">TICKETMASTER</h3>
            <button
              onClick={() => setIsOpen(false)}
              className="hover:bg-gray-800 p-1 rounded"
            >
              <X size={20} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-xs px-3 py-2 rounded-lg font-mono text-xs whitespace-pre-wrap ${
                    msg.role === 'user'
                      ? 'bg-black text-white'
                      : 'bg-gray-200 text-black border border-black'
                  }`}
                >
                  {msg.content}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-gray-200 text-black border border-black px-3 py-2 rounded-lg font-mono text-xs">
                  Analyzing...
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="border-t-2 border-black p-3 flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="Ask or say 'cipher'..."
              className="flex-1 px-2 py-1 border border-black rounded font-mono text-xs focus:outline-none focus:ring-2 focus:ring-black"
              disabled={isLoading}
            />
            <button
              onClick={handleSendMessage}
              disabled={isLoading || !input.trim()}
              className="px-3 py-1 bg-black text-white border border-black rounded font-mono text-xs hover:bg-gray-800 disabled:opacity-50"
            >
              Send
            </button>
          </div>
        </div>
      )}
    </>
  );
}
