import { useState, useEffect } from "react";

function getTimeLeft(expiryDate) {
  return Math.max(0, expiryDate - Date.now());
}

function formatTime(ms) {
  const totalSeconds = Math.floor(ms / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return `${hours}h ${minutes}m ${seconds}s`;
}

const Countdown = ({ expiryDate }) => {
  const [timeLeft, setTimeLeft] = useState(() => getTimeLeft(expiryDate));

  useEffect(() => {
    if (!expiryDate) return;

    const timer = setInterval(() => {
      const remaining = getTimeLeft(expiryDate);
      setTimeLeft(remaining);
      if (remaining === 0) clearInterval(timer);
    }, 1000);

    return () => clearInterval(timer);
  }, [expiryDate]);

  if (!expiryDate || timeLeft === 0) return null;

  return <div className="de_countdown">{formatTime(timeLeft)}</div>;
};

export default Countdown;