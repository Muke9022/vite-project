import { useEffect, useState } from "react";

const Clockk = () => {
  const [time, setTime] = useState(new Date().toLocaleTimeString());
  const [color, setColor] = useState('red');

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date().toLocaleTimeString());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div>
      <h1>Clock</h1>

      <select onChange={(event) => setColor(event.target.value)} value={color}>
        <option value="red">Red</option>
        <option value="yellow">Yellow</option>
        <option value="blue">Blue</option>
      </select>

      <h3 style={{ color: color, background: "aqua" }}>{time}</h3>
    </div>
  );
};

export default Clockk;
