import './App.css';
import React, { useState, useRef} from 'react'

function App() {
  const nextIdRef = useRef(0)

  const [count, setCount] = useState(0);
  const [histories, setHistories] = useState([]);

  const handleApply = (apply_value) => {
    setCount((prev) => prev + apply_value);
        setHistories((prev) =>　[...prev,
      {id: nextIdRef.current++, add_num: apply_value}
    ])
  };

  const handleResetHistories = () => {
    setCount(0);
    setHistories([]);
    nextIdRef.current = 0;
  };

  return (
    <div className="App">

      <span>{count}</span>
      <button type='button' onClick={() => handleApply(1)}>+1</button>
      <button type='button' onClick={() => handleApply(-1)}>-1</button>

      { histories.length === 0 ? (
        <span>操作履歴はありません</span>
        ) : (
          <ul>
            {histories.map((history) => <li key={history.id}>計算内容：{ history.add_num }</li>)}
          </ul>
        )
      }

      <button type='button' onClick={handleResetHistories}>リセット</button>
    </div>
  );
}

export default App;
