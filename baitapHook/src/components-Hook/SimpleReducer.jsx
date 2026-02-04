//Bài này sử dụng useReducer để quản lý trạng thái của một bộ đếm (counter) với các hành động tăng, giảm và đặt lại giá trị.
import React, { useReducer } from 'react';

const initialState = { count: 0 };

function reducer(state, action) {
  switch (action.type) {
    case 'up':
      return { count: state.count + 1 };
    case 'down':
      return { count: state.count - 1 };
    case 'reset':
      return { count: 0 };
    default:
      return state;
  }
}

function SimpleReducer() {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <div>
      <h3>useReducer: Counter</h3>
      <h1>{state.count}</h1>
      <button onClick={() => dispatch({ type: 'up' })}>Up</button>
      <button onClick={() => dispatch({ type: 'down' })}>Down</button>
      <button onClick={() => dispatch({ type: 'reset' })}>Reset</button>
    </div>
  );
}

export default SimpleReducer;   