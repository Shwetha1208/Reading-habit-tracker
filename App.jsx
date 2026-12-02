import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [bookName, setBookName] = useState('');
  const [totalPages, setTotalPages] = useState('');
  const [pagesRead, setPagesRead] = useState('');
  const [savedBook, setSavedBook] = useState(null);
  const [waterIntake, setWaterIntake] = useState(0);
  const dailyGoal = 2000;

  useEffect(() => {
    const storedBook = localStorage.getItem('reactReadingProgress');
    if (storedBook) {
      setSavedBook(JSON.parse(storedBook));
    }
    const storedWater = localStorage.getItem('reactWaterIntake');
    if (storedWater) {
      setWaterIntake(parseInt(storedWater, 10));
    }
  }, []);

  const handleUpdateReading = (e) => {
    e.preventDefault();
    const total = parseInt(totalPages, 10);
    const read = parseInt(pagesRead, 10);

    if (!bookName.trim() || isNaN(total) || isNaN(read) || total <= 0) {
      alert('Please enter valid book details!');
      return;
    }

    const percentage = Math.min(100, Math.round((read / total) * 100));
    const remainingPages = Math.max(0, total - read);
    const estimatedDays = Math.ceil(remainingPages / 15);

    const bookData = {
      bookName,
      totalPages: total,
      pagesRead: read,
      percentage,
      remainingPages,
      estimatedDays,
    };

    localStorage.setItem('reactReadingProgress', JSON.stringify(bookData));
    setSavedBook(bookData);
    setBookName('');
    setTotalPages('');
    setPagesRead('');
  };

  const addWater = (amount) => {
    const updated = waterIntake + amount;
    setWaterIntake(updated);
    localStorage.setItem('reactWaterIntake', updated.toString());
  };

  const resetWater = () => {
    setWaterIntake(0);
    localStorage.setItem('reactWaterIntake', '0');
  };

  const waterPercentage = Math.min(100, Math.round((waterIntake / dailyGoal) * 100));

  return (
    <div className="container">
      <h1>📚 Smart Reading & Habit Tracker</h1>
      <p className="subtitle">Built with React.js for daily reading and hydration goals</p>

      <div className="card">
        <h2>📖 Book Reading Progress</h2>
        <form onSubmit={handleUpdateReading} className="input-group">
          <input
            type="text"
            placeholder="Book Name (e.g., Malegalalli Madumagalu)"
            value={bookName}
            onChange={(e) => setBookName(e.target.value)}
          />
          <input
            type="number"
            placeholder="Total Pages"
            value={totalPages}
            onChange={(e) => setTotalPages(e.target.value)}
          />
          <input
            type="number"
            placeholder="Pages Read So Far"
            value={pagesRead}
            onChange={(e) => setPagesRead(e.target.value)}
          />
          <button type="submit">Update Progress</button>
        </form>

        {savedBook && (
          <div className="result-box">
            <p><strong>Current Book:</strong> {savedBook.bookName}</p>
            <p><strong>Progress:</strong> {savedBook.pagesRead} / {savedBook.totalPages} pages ({savedBook.percentage}% completed)</p>
            <p className="forecast-text">
              {savedBook.remainingPages === 0
                ? '🎉 Congratulations! You have completed this book.'
                : `📅 Pace Forecast: ${savedBook.remainingPages} pages left (~${savedBook.estimatedDays} days at 15 pages/day).`}
            </p>
          </div>
        )}
      </div>

      <div className="card">
        <h2>💧 Daily Water Intake (Goal: 2000 ml)</h2>
        <div className="water-controls">
          <button onClick={() => addWater(250)}>+ 1 Glass (250 ml)</button>
          <button onClick={() => addWater(500)}>+ 1 Bottle (500 ml)</button>
          <button className="reset-btn" onClick={resetWater}>Reset</button>
        </div>
        <div className="progress-container">
          <div className="progress-bar" style={{ width: `${waterPercentage}%` }}>
            {waterPercentage}%
          </div>
        </div>
        <p className="status-text">{waterIntake} / {dailyGoal} ml completed</p>
      </div>
    </div>
  );
}

export default App;