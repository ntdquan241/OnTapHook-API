// Bài này sử dụng useEffect để lắng nghe sự kiện resize của cửa sổ trình duyệt và cập nhật chiều rộng hiện tại của cửa sổ.
import React, { useState, useEffect } from 'react';

function SimpleEffect() {
  const [width, setWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => setWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div>
      <h3>useEffect: Window Width</h3>
      <h1>{width} px</h1>
    </div>
  );
}

export default SimpleEffect;