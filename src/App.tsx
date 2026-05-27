import { useState, useEffect, useRef } from 'react';
import './App.css';
import { Circle } from './Circle/Circle';

function App() {
  const [activeColor, setActiveColor] = useState('red');

  const RedColorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (RedColorRef.current) {
      RedColorRef.current.focus();
    }
  }, []);

  const handleClickColor = (
    color: string,
    e: React.MouseEvent<HTMLDivElement> | React.KeyboardEvent<HTMLDivElement>
  ) => {
    if ('key' in e && e.key !== 'Enter') {
      return;
    }
    setActiveColor(color);
  };

  return (
    <div className="semaphore-container">
      <div className="semaphore-item">
        <Circle
          color="red"
          active={activeColor === 'red'}
          onClick={(e) => handleClickColor('red', e)}
          onKeyDown={(e) => handleClickColor('red', e)}
          ref={RedColorRef}
        />
      </div>
      <div className="semaphore-item">
        <Circle
          color="orange"
          active={activeColor === 'orange'}
          onClick={(e) => handleClickColor('orange', e)}
          onKeyDown={(e) => handleClickColor('orange', e)}
        />
      </div>
      <div className="semaphore-item">
        <Circle
          color="green"
          active={activeColor === 'green'}
          onClick={(e) => handleClickColor('green', e)}
          onKeyDown={(e) => handleClickColor('green', e)}
        />
      </div>
    </div>
  );
}

export default App;
