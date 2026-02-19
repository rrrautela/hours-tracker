import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const INITIAL_MINUTES = 300 * 60;

  const [remainingMinutes, setRemainingMinutes] = useState(() => {
    const saved = localStorage.getItem('remainingMinutes');
    if (saved !== null) {
      return parseInt(saved, 10);
    }
    localStorage.setItem('remainingMinutes', INITIAL_MINUTES.toString());
    return INITIAL_MINUTES;
  });

  const [hoursInput, setHoursInput] = useState('');
  const [minutesInput, setMinutesInput] = useState('');
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    localStorage.setItem('remainingMinutes', remainingMinutes.toString());
  }, [remainingMinutes]);

  const handleSubtract = () => {
    const h = parseInt(hoursInput === '' ? '0' : hoursInput, 10);
    const m = parseInt(minutesInput === '' ? '0' : minutesInput, 10);

    if (h < 0 || m < 0) {
      alert("Time cannot be negative");
      return;
    }

    if (h === 0 && m === 0) return;

    // Direct subtraction without confirmation
    const totalSubtract = h * 60 + m;
    setRemainingMinutes(prev => Math.max(0, prev - totalSubtract));

    setHoursInput('');
    setMinutesInput('');
  };

  const handleEditHours = (val) => {
    const newHours = parseInt(val || '0', 10);
    const currentMinutes = remainingMinutes % 60;
    setRemainingMinutes(newHours * 60 + currentMinutes);
  };

  const handleEditMinutes = (val) => {
    let newMinutes = parseInt(val || '0', 10);
    const currentHours = Math.floor(remainingMinutes / 60);
    setRemainingMinutes(currentHours * 60 + newMinutes);
  };

  const displayHours = Math.floor(remainingMinutes / 60);
  const displayMinutes = remainingMinutes % 60;

  const progress = (remainingMinutes / INITIAL_MINUTES) * 100;

  return (
    <div className="container">
      <button
        className="edit-toggle-btn"
        onClick={() => setIsEditing(!isEditing)}
        title={isEditing ? "Save" : "Edit Time"}
      >
        {isEditing ? "SAVE" : "EDIT"}
      </button>

      <div className="top-section">
        {isEditing ? (
          <div className="edit-time-wrapper">
            <div className="edit-unit">
              <input
                className="huge-input"
                type="number"
                value={displayHours}
                onChange={(e) => handleEditHours(e.target.value)}
                min="0"
              />
              <span className="label">hours</span>
            </div>
            <div className="edit-unit">
              <input
                className="huge-input"
                type="number"
                value={displayMinutes}
                onChange={(e) => handleEditMinutes(e.target.value)}
                min="0"
                max="59"
              />
              <span className="label">mins</span>
            </div>
          </div>
        ) : (
          <h1 className="countdown-display">
            <span className="time-unit">{displayHours}<span className="unit-label">h</span></span>
            <span className="time-unit">{displayMinutes}<span className="unit-label">m</span></span>
          </h1>
        )}
      </div>

      <div className={`controls-section ${isEditing ? 'blurred' : ''}`}>
        <div className="middle-section">
          <div className="input-group">
            <div className="input-wrapper">
              <input
                type="number"
                value={hoursInput}
                onChange={e => setHoursInput(e.target.value)}
                placeholder="0"
                min="0"
              />
              <span className="input-label">HRS</span>
            </div>
            <div className="input-wrapper">
              <input
                type="number"
                value={minutesInput}
                onChange={e => setMinutesInput(e.target.value)}
                placeholder="0"
                min="0"
              />
              <span className="input-label">MIN</span>
            </div>
          </div>
        </div>

        <div className="bottom-section">
          <button className="subtract-btn" onClick={handleSubtract} disabled={isEditing}>
            SUBTRACT
          </button>
        </div>
      </div>

      <div className="grid-map-container">
        <div className="grid-map">
          {Array.from({ length: 300 }).map((_, i) => {
            const hoursCompleted = (INITIAL_MINUTES - remainingMinutes) / 60;
            const isCompleted = i < Math.floor(hoursCompleted);
            const isCurrent = i === Math.floor(hoursCompleted);
            const partial = isCurrent ? (hoursCompleted % 1) : 0;

            return (
              <div
                key={i}
                className={`grid-block ${isCompleted ? 'filled' : ''} ${isCurrent ? 'current' : ''}`}
                title={`Hour ${i + 1}`}
                style={isCurrent ? { '--partial': partial } : {}}
              />
            );
          })}
        </div>
        <div className="grid-label">PROGRESS MAP (300 HOURS)</div>
      </div>

      <div className="footer">
        300 Hour Mission
      </div>
    </div>
  )
}

export default App
