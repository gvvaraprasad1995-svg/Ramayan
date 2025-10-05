import { useState, useEffect } from 'react';
import ChatMessage from './components/ChatMessage';
import ChatInput from './components/ChatInput';
import { searchKnowledge, getDefaultResponse } from './components/ramayanaKnowledge';
import './App.css';

function App() {
  const [messages, setMessages] = useState([]);
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    setMessages([
      { id: 1, text: getDefaultResponse(), isUser: false }
    ]);
  }, []);

  const generateResponse = (query) => {
    const results = searchKnowledge(query);

    if (results.length === 0) {
      return "I couldn't find specific information about that in my knowledge of the Valmiki Ramayana. Could you rephrase your question or ask about specific characters (Rama, Sita, Hanuman, Ravana), kandas (Bala, Ayodhya, Aranya, Kishkindha, Sundara, Yuddha, Uttara), or events from the epic?";
    }

    let response = "";

    if (results.length === 1) {
      const item = results[0];
      response = `📖 ${item.title} (${item.kanda})\n\n${item.content}`;
    } else {
      response = "Here's what I found:\n\n";
      results.forEach((item, index) => {
        response += `${index + 1}. ${item.title} (${item.kanda})\n${item.content}\n\n`;
      });
    }

    return response;
  };

  const handleSendMessage = (text) => {
    const userMessage = {
      id: Date.now(),
      text: text,
      isUser: true
    };

    setMessages(prev => [...prev, userMessage]);
    setIsProcessing(true);

    setTimeout(() => {
      const botResponse = {
        id: Date.now() + 1,
        text: generateResponse(text),
        isUser: false
      };

      setMessages(prev => [...prev, botResponse]);
      setIsProcessing(false);
    }, 500);
  };

  return (
    <div className="app-container">
      <div className="header">
        <div className="header-content">
          <h1 className="header-title">Valmiki Ramayana Guide</h1>
          <p className="header-subtitle">Your companion for the ancient epic</p>
        </div>
        <div className="header-decoration"></div>
      </div>

      <div className="chat-container">
        <div className="chat-messages">
          {messages.map((message) => (
            <ChatMessage
              key={message.id}
              message={message.text}
              isUser={message.isUser}
            />
          ))}
          {isProcessing && (
            <div className="chat-message bot-message">
              <div className="message-avatar">📿</div>
              <div className="message-content">
                <div className="typing-indicator">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="chat-input-container">
          <ChatInput
            onSendMessage={handleSendMessage}
            disabled={isProcessing}
          />
        </div>
      </div>
    </div>
  );
}

export default App;
