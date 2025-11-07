
import React from 'react';
import ChatInterface from './components/ChatInterface';

const App: React.FC = () => {
  return (
    <div className="h-screen w-screen bg-gradient-to-br from-yellow-100 via-orange-100 to-yellow-200 overflow-hidden">
      <ChatInterface />
    </div>
  );
};

export default App;
