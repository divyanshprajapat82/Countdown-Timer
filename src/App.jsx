import React, { useState, useEffect } from 'react';

function App() {
  const [targetTime, setTargetTime] = useState('');
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [isRunning, setIsRunning] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    let interval;
    if (isRunning && targetTime) {
      interval = setInterval(() => {
        const now = new Date().getTime();
        const target = new Date(targetTime).getTime();
        const difference = target - now;

        if (difference > 0) {
          const days = Math.floor(difference / (1000 * 60 * 60 * 24));
          const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
          const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
          const seconds = Math.floor((difference % (1000 * 60)) / 1000);
          setTimeLeft({ days, hours, minutes, seconds });
          setMessage('');
        } else {
          setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
          setMessage('Time\'s up!');
          setIsRunning(false);
          clearInterval(interval);
        }
      }, 1000);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isRunning, targetTime]);

  const startCountdown = () => {
    if (targetTime) {
      setIsRunning(true);
    }
  };

  const resetCountdown = () => {
    setIsRunning(false);
    setTargetTime('');
    setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
    setMessage('');
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-md max-w-md w-full p-6">
        <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">Countdown Timer</h1>

        {!isRunning ? (
          <div className="mb-6">
            <label htmlFor="targetTime" className="block text-sm font-medium text-gray-700 mb-2">
              Set Target Date and Time:
            </label>
            <input
              type="datetime-local"
              id="targetTime"
              value={targetTime}
              onChange={(e) => setTargetTime(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 mb-3"
            />
            <button
              onClick={startCountdown}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-md transition duration-200 cursor-pointer"
              disabled={!targetTime}
            >
              Start Countdown
            </button>
          </div>
        ) : (
          <div className="mb-6">
            <button
              onClick={resetCountdown}
              className="w-full bg-gray-600 hover:bg-gray-700 text-white font-medium py-2 px-4 rounded-md transition duration-200 cursor-pointer"
            >
              Reset
            </button>
          </div>
        )}

        <div>
          <h2 className="text-xl font-semibold text-gray-800 mb-4 text-center">Time Remaining:</h2>
          <div className="bg-gray-50 rounded-lg p-4 flex justify-around">
            <div className="text-center">
              <span className="block text-4xl font-bold text-blue-600 mb-1">{timeLeft.days}</span>
              <span className="text-xs text-gray-500 uppercase">Days</span>
            </div>
            <div className="text-center">
              <span className="block text-4xl font-bold text-blue-600 mb-1">{timeLeft.hours}</span>
              <span className="text-xs text-gray-500 uppercase">Hours</span>
            </div>
            <div className="text-center">
              <span className="block text-4xl font-bold text-blue-600 mb-1">{timeLeft.minutes}</span>
              <span className="text-xs text-gray-500 uppercase">Minutes</span>
            </div>
            <div className="text-center">
              <span className="block text-4xl font-bold text-blue-600 mb-1">{timeLeft.seconds}</span>
              <span className="text-xs text-gray-500 uppercase">Seconds</span>
            </div>
          </div>
          {message && (
            <p className="mt-4 text-green-600 font-semibold text-center">{message}</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;