'use client';
import { useState } from 'react';

export function AIChat() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');

  const sendMessage = async (content) => {
    console.log('🚀 SENDING:', content);
    
    try {
      const response = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: [{ role: 'user', content }] })
      });
      
      console.log('📡 RESPONSE STATUS:', response.status);
      const data = await response.json();
      console.log('📦 DATA:', data);
      
    } catch (error) {
      console.error('❌ ERROR:', error);
    }
  };

  return (
    <div style={{padding: '20px'}}>
      <h1>🤖 AI Test</h1>
      <button onClick={() => sendMessage('test question')}>
        TEST API CALL
      </button>
      <p>Check browser console for logs!</p>
    </div>
  );
}