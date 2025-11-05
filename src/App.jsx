import React, { useState, useRef, useEffect } from 'react';
import './index.css';

function MessageLogger() {
  
  const [message, setMessage] = useState('');

  
  const inputRef = useRef(null);

 
  const historyRef = useRef([]);

  
  useEffect(() => {
    if (message.trim() !== '') {
      
      inputRef.current.value = '';

      
      historyRef.current.push(message);
    }
  }, [message]);

 
  const handleClick = () => {
    const newMessage = inputRef.current.value;
    setMessage(newMessage);
  };

  return (
    <div>
      <p>Last Message:</p>
      <p>{message}</p>

      <p>Message History:</p>
      <ul>
        {historyRef.current.map((msg, index) => (
          <li key={index}>{msg}</li>
        ))}
      </ul>

      <input type="text" ref={inputRef} placeholder="Type a message" />
      <button onClick={handleClick}>Send</button>
    </div>
  );
}

export default MessageLogger;
