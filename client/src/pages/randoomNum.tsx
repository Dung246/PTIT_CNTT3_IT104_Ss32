// src/pages/RandomNumber.tsx
import React from 'react';
import { Provider, useDispatch, useSelector } from 'react-redux';
import { randomNumberStore, addRandomNumber } from '../store/reducers/numberStore';
import type { RandomNumberState } from '../store/reducers/numberStore';

const RandomNumberContent = () => {
  const dispatch = useDispatch();
  const numbers = useSelector((state: RandomNumberState) => state);

  const handleGenerate = () => {
    const random = Math.floor(Math.random() * 100);
    dispatch(addRandomNumber(random));
  };

  return (
    <div style={{ textAlign: 'center' }}>
      <h3>{JSON.stringify(numbers)}</h3>
      <button onClick={handleGenerate}>Generate Random Number</button>
    </div>
  );
};

const RandomNumber = () => (
  <Provider store={randomNumberStore}>
    <RandomNumberContent />
  </Provider>
);

export default RandomNumber;
