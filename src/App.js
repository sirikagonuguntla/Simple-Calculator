import React, { useState } from 'react';
import './App.css'; // Keep your styles!

function App() {
  const [num1, setNum1] = useState('');
  const [num2, setNum2] = useState('');
  const [operation, setOperation] = useState('+');
  const [result, setResult] = useState(null);

  const calculateResult = () => {
    let res;
    switch (operation) {
      case '+':
        res = Number(num1) + Number(num2);
        break;
      case '-':
        res = Number(num1) - Number(num2);
        break;
      case '*':
        res = Number(num1) * Number(num2);
        break;
      case '/':
        res = Number(num1) / Number(num2);
        break;
      default:
        res = '';
        break;
    }
    setResult(res);
  };

  return (
    <div className="app-container">
      <div className="app-title">Simple Calculator</div>
      <div className="inputs-group">
        <input
          type="number"
          value={num1}
          onChange={e => setNum1(e.target.value)}
          placeholder="First number"
          className="number-input"
        />
        <select value={operation} onChange={e => setOperation(e.target.value)} className="number-input" style={{width: '60px'}}>
          <option value="+">+</option>
          <option value="-">-</option>
          <option value="*">*</option>
          <option value="/">/</option>
        </select>
        <input
          type="number"
          value={num2}
          onChange={e => setNum2(e.target.value)}
          placeholder="Second number"
          className="number-input"
        />
      </div>
      <div className="buttons-group">
        <button onClick={calculateResult} className="calc-btn">Result</button>
      </div>
      {result !== null && (
        <div className="result">
          Result: {result}
        </div>
      )}
    </div>
  );
}

export default App;
