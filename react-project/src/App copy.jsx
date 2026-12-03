import { useState, useEffect } from 'react';
// 1. Import your new utility, service, and style files
import { addNumbers } from './utils/math';
import { fetchMockData } from './services/apiTest';
import './styles/test.css'; 

function App() {
  const [apiMessage, setApiMessage] = useState("Loading message...");

  // 2. Test the service folder logic on mount
  useEffect(() => {
    fetchMockData().then((data) => {
      setApiMessage(data.message);
    });
  }, []);

  // 3. Test the utility folder logic
  const sumResult = addNumbers(5, 10);

  return (
    <div style={{ padding: '20px' }}>
      <h1>Folder Architecture Test</h1>
      
      {/* Test style folder functionality */}
      <div className="test-highlight">
        If this text has a blue background, your Styles folder works!
      </div>

      {/* Test utility folder functionality */}
      <p>Utility Test: 5 + 10 = <strong>{sumResult}</strong> (Should be 15)</p>

      {/* Test service folder functionality */}
      <p>Service Test: <strong>{apiMessage}</strong></p>
    </div>
  );
}

export default App;
