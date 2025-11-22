import React, {useEffect, useRef, useState} from 'react';
import './CounterTimer.css'; 

function CounterTimer() {
    const [time, setTime] = useState(0);                // Time in seconds
    const [isActive, setIsActive] = useState(false);    // Timer running
    const [isPaused, setIsPaused] = useState(false);    // Paused state
    const intervalRef = useRef(null);                   // Interval reference

    const handleInput = (event) => {
      const value = event.target.value;
      if (value === "") {
        setTime(0);
        return;
      }
      setTime(parseInt(value) * 60); // Convert minutes to seconds
    };

    const formatTime = () => {
      const minutes = String(Math.floor(time / 60)).padStart(2, '0');
      const seconds = String(time % 60).padStart(2, '0');
      return `${minutes}:${seconds}`;
    };

    const handleStart = () => {
      if (time === 0) return;
      setIsActive(true);
      setIsPaused(false);
    };

    const handlePause = () => {
      setIsPaused(!isPaused);
    };

    const handleReset = () => {
      clearInterval(intervalRef.current);
      setIsActive(false);
      setIsPaused(false);
      setTime(0);
    };

    useEffect(() => {
      if (isActive && !isPaused && time > 0) {
        intervalRef.current = setInterval(() => {
          setTime(prev => prev - 1);
        }, 1000);
      } 
      else if(time === 0) {
        clearInterval(intervalRef.current);
        setIsActive(false);
        alert("Time's up!");
        
      }
      return () => clearInterval(intervalRef.current);
    }, [isActive, isPaused, time]);

    return (
      <div className='countdown-timer'>
        <h1>Counter Timer</h1>

        <div className='timer-display'>
          <input
            type="number"
            placeholder='Enter time in minutes'
            onChange={handleInput}
          />
          <div>{formatTime()}</div>
        </div>

        <div className='timer-controls'>
          <button onClick={handleStart} disabled={isActive && !isPaused}>Start</button>
          <button onClick={handlePause} disabled={!isActive}>{isPaused ? "Resume" : "Pause"}</button>
          <button onClick={handleReset}>Reset</button>
        </div>
      </div>
    );
}

export default CounterTimer;
