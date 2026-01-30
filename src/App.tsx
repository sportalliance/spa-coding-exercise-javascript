import { useEffect } from 'react';
import './style.css';
import { runExercise } from './exercise';

export default function App() {
  useEffect(() => {
    runExercise();
  }, []);

  return (
    <div>
      <h1>Hello!</h1>
    </div>
  );
}

