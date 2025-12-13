'use client';

import { useState } from 'react';

export default function AIAdvisorPage() {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    {
      id: '1',
      role: 'assistant',
      content: 'Welcome to your AI Financial Assistant! I can help you with budgeting, savings, and financial planning.',
    }
  ]);
  const [isLoading, setIsLoading] = useState(false);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: input.trim(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    setTimeout(() => {
      const aiMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: generateResponse(input),
      };
      setMessages(prev => [...prev, aiMessage]);
      setIsLoading(false);
    }, 1000);
  };

  const generateResponse = (question) => {
    const responses = {
      'save money': 'Here are ways to save money: Track expenses, Create budgets, Cut subscriptions, Cook at home.',
      'budget': 'The 50/30/20 rule: 50% needs, 30% wants, 20% savings.',
      'emergency fund': 'Emergency fund should cover 3-6 months expenses. Start with $1000.',
      'expenses': 'Reduce expenses: Review subscriptions, Use coupons, Buy generic brands.'
    };

    for (let key in responses) {
      if (question.toLowerCase().includes(key)) {
        return responses[key];
      }
    }

    return 'Great question! Focus on tracking spending and creating budgets for better financial health.';
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const suggestedQuestions = [
    'How can I save more money?',
    'What is the 50/30/20 rule?',
    'How to create a budget?',
    'Tips for reducing expenses'
  ];

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="flex items-center gap-3 mb-6">
        <span className="text-4xl">🤖</span>
        <h1 className="text-3xl font-bold text-foreground">AI Financial Advisor</h1>
      </div>

      <div className="bg-muted/30 border rounded-lg p-6 mb-6 h-96 overflow-y-auto">
        {messages.map((message) => (
          <div 
            key={message.id}
            className={`mb-4 flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`max-w-[70%] p-3 rounded-lg ${
              message.role === 'user' 
                ? 'bg-primary text-primary-foreground' 
                : 'bg-background border'
            }`}>
              <div className="font-semibold text-sm mb-1">
                {message.role === 'user' ? 'You' : 'AI Assistant'}
              </div>
              <div className="whitespace-pre-line text-sm">
                {message.content}
              </div>
            </div>
          </div>
        ))}
        
        {isLoading && (
          <div className="flex justify-start mb-4">
            <div className="bg-background border p-3 rounded-lg">
              <div className="font-semibold text-sm mb-1">AI Assistant</div>
              <div className="text-sm italic text-muted-foreground">Thinking...</div>
            </div>
          </div>
        )}
      </div>

      {messages.length === 1 && (
        <div className="mb-6">
          <h4 className="font-medium mb-3 text-foreground">Try asking me:</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {suggestedQuestions.map((question, index) => (
              <button
                key={index}
                onClick={() => {
                  setInput(question);
                  setTimeout(() => handleSend(), 100);
                }}
                className="p-2 text-sm border border-primary text-primary bg-background hover:bg-primary/10 rounded transition-colors text-left"
              >
                {question}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="flex gap-3">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Ask me anything about finances..."
          className="flex-1 p-3 border border-input bg-background text-foreground rounded resize-none h-16"
          disabled={isLoading}
        />
        <button 
          onClick={handleSend}
          disabled={!input.trim() || isLoading}
          className="px-6 py-3 bg-primary text-primary-foreground rounded hover:bg-primary/90 disabled:opacity-50"
        >
          {isLoading ? '...' : 'Send'}
        </button>
      </div>
    </div>
  );
}
