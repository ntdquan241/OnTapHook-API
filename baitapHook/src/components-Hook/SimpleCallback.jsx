//Bài này sử dụng useCallback để tối ưu hóa việc truyền hàm callback cho một component con, tránh việc render lại không cần thiết khi state khác thay đổi.
import React, { useState, useCallback } from 'react';

// Component con (Chỉ render lại nếu props thay đổi)
const ChildBtn = React.memo(({ onClick }) => {
  console.log("Child Button Rendered");
  return <button onClick={onClick}>Click Me</button>;
});

function SimpleCallback() {
  const [count, setCount] = useState(0);
  const [other, setOther] = useState(0);

  // useCallback giúp hàm này không bị tạo mới khi 'other' thay đổi
  const handleClick = useCallback(() => {
    setCount(prev => prev + 1);
  }, []);

  return (
    <div>
      <h3>useCallback: Optimization</h3>
      <p>Count: {count}</p>
      <ChildBtn onClick={handleClick} />
      
      <hr />
      <p>Other State: {other}</p>
      <button onClick={() => setOther(other + 1)}>Tăng Other (Không render con)</button>
    </div>
  );
}

export default SimpleCallback;