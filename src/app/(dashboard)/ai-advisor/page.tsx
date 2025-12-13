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

    // Simulate AI response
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
      'save money': 'Here are some great ways to save money:\n• Track your expenses\n• Create a budget using the 50/30/20 rule\n• Cut unnecessary subscriptions\n• Cook at home instead of dining out\n• Set up automatic savings',
      'budget': 'The 50/30/20 rule is a great budgeting method:\n• 50% for needs (rent, groceries, utilities)\n• 30% for wants (entertainment, dining out)\n• 20% for savings and debt repayment',
      'emergency fund': 'Your emergency fund should cover 3-6 months of expenses. Start small and build gradually:\n• Begin with  as initial goal\n• Save automatically each month\n• Keep it in a high-yield savings account',
      'expenses': 'To reduce expenses:\n• Review monthly subscriptions\n• Use coupons and cashback apps\n• Buy generic brands\n• Plan meals and shop with a list\n• Consider cheaper alternatives for entertainment'
    };

    for (let key in responses) {
      if (question.toLowerCase().includes(key)) {
        return responses[key];
      }
    }

    return Great question! Here's my advice: Focus on tracking your spending first, then create a realistic budget. Small consistent changes make the biggest impact on your financial health. Would you like specific advice on any area of your finances?;
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const suggestedQuestions = [
    'How can I save more money?',
    "What's the 50/30/20 rule?",
    'How to create a budget?',
    'Tips for reducing expenses'
  ];

  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
      <h1 style={{ fontSize: '32px', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
        🤖 AI Financial Advisor
      </h1>

      {/* Messages */}
      <div style={{ 
        backgroundColor: '#f8f9fa', 
        border: '1px solid #ddd', 
        borderRadius: '8px', 
        padding: '20px',
        marginBottom: '20px',
        height: '400px',
        overflowY: 'auto'
      }}>
        {messages.map((message) => (
          <div 
            key={message.id}
            style={{ 
              marginBottom: '15px',
              textAlign: message.role === 'user' ? 'right' : 'left'
            }}
          >
            <div style={{
              display: 'inline-block',
              padding: '10px 15px',
              borderRadius: '8px',
              maxWidth: '70%',
              backgroundColor: message.role === 'user' ? '#10b981' : 'white',
              color: message.role === 'user' ? 'white' : 'black',
              border: message.role === 'assistant' ? '1px solid #ddd' : 'none'
            }}>
              <strong>{message.role === 'user' ? 'You' : 'AI Assistant'}:</strong><br />
              <div style={{ whiteSpace: 'pre-line', marginTop: '5px' }}>
                {message.content}
              </div>
            </div>
          </div>
        ))}
        
        {isLoading && (
          <div style={{ textAlign: 'left', marginBottom: '15px' }}>
            <div style={{
              display: 'inline-block',
              padding: '10px 15px',
              borderRadius: '8px',
              backgroundColor: 'white',
              border: '1px solid #ddd'
            }}>
              <strong>AI Assistant:</strong><br />
              <em>Thinking...</em>
            </div>
          </div>
        )}
      </div>

      {/* Suggested Questions */}
      {messages.length === 1 && (
        <div style={{ marginBottom: '20px' }}>
          <h4>Try asking me:</h4>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '10px', marginTop: '10px' }}>
            {suggestedQuestions.map((question, index) => (
              <button
                key={index}
                onClick={() => {
                  setInput(question);
                  setTimeout(() => handleSend(), 100);
                }}
                style={{
                  padding: '8px 12px',
                  border: '1px solid #10b981',
                  borderRadius: '4px',
                  backgroundColor: 'white',
                  color: '#10b981',
                  cursor: 'pointer',
                  fontSize: '14px'
                }}
                onMouseOver={(e) => e.target.style.backgroundColor = '#f0f9ff'}
                onMouseOut={(e) => e.target.style.backgroundColor = 'white'}
              >
                {question}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input */}
      <div style={{ display: 'flex', gap: '10px' }}>
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Ask me anything about finances..."
          style={{ 
            flex: 1, 
            padding: '10px', 
            border: '1px solid #ddd', 
            borderRadius: '4px',
            resize: 'none',
            height: '60px'
          }}
          disabled={isLoading}
        />
        <button 
          onClick={handleSend}
          disabled={!input.trim() || isLoading}
          style={{ 
            padding: '10px 20px', 
            backgroundColor: input.trim() && !isLoading ? '#10b981' : '#ccc', 
            color: 'white', 
            border: 'none', 
            borderRadius: '4px',
            cursor: input.trim() && !isLoading ? 'pointer' : 'not-allowed',
            minWidth: '80px'
          }}
        >
          {isLoading ? '...' : 'Send'}
        </button>
      </div>
    </div>
  );
}
