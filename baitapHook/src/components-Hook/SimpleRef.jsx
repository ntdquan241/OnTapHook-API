//Bài này sử dụng useRef để tạo một tham chiếu đến một ô input và cung cấp chức năng để focus vào ô input đó khi người dùng nhấn nút.
import React, { useRef } from 'react';

function SimpleRef() {
  const inputRef = useRef(null);

  const handleFocus = () => {
    inputRef.current.focus();
    inputRef.current.style.backgroundColor = 'yellow';
  };

  return (
    <div>
      <h3>useRef: Focus Input</h3>
      <input ref={inputRef} placeholder="Bấm nút để focus..." />
      <button onClick={handleFocus}>Focus vào ô input</button>
    </div>
  );
}

export default SimpleRef;