//Bài này sử dụng useMemo để tối ưu hóa hiệu suất của một phép tính tốn kém (expensive calculation) bằng cách ghi nhớ (memoize) kết quả của phép tính dựa trên các phụ thuộc.
import React, { useState, useMemo } from 'react';

function SimpleMemo() {
  const [number, setNumber] = useState(0);
  const [dark, setDark] = useState(false);

  const doubleNumber = useMemo(() => {
    console.log("Đang tính toán...");
    for (let i = 0; i < 1000000000; i++) {} 
    return number * 2;
  }, [number]);

  return (
    <div style={{ background: dark ? '#333' : '#fff', color: dark ? '#fff' : '#000' }}>
      <h3>useMemo: Expensive Calc</h3>
      <input 
        type="number" 
        value={number} 
        onChange={e => setNumber(parseInt(e.target.value))} 
      />
      <p>Kết quả x2: {doubleNumber}</p>
      
      <button onClick={() => setDark(!dark)}>Đổi màu nền</button>
    </div>
  );
}

export default SimpleMemo;