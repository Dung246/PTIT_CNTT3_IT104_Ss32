import React from 'react';
import { Provider, useDispatch, useSelector } from 'react-redux';
import { counterStore } from '../store/reducers/CounterStore';
import type { CounterState } from '../store/reducers/CounterStore';

type RootState = CounterState;

const CounterContent = () => {
  const dispatch = useDispatch();
  const count = useSelector((state: RootState) => state.count);

  return (
    <div>
      <h3>Counter: {count}</h3>
      <button onClick={() => dispatch({ type: 'INCREMENT' })}>Tăng</button>
      <button onClick={() => dispatch({ type: 'DECREMENT' })}>Giảm</button>
    </div>
  );
};

const Counter = () => (
  <Provider store={counterStore}>
    <CounterContent />
  </Provider>
);

export default Counter;
