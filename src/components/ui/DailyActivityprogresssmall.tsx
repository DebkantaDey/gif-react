import React from 'react';
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';

const DailyActivityprogresssmall: React.FC = () => {
  const percentage: number = 65;

  return (
    <div style={styles.page}>
      {/* <header style={styles.header}>
        <h1>Progress Tracker</h1>
      </header> */}

      <main style={styles.main}>
        
          {/* <h2 style={styles.cardTitle}>Task Completion</h2> */}
          <div style={styles.progressWrapper}>
            <CircularProgressbar
              value={percentage}
            //   text={`${percentage}%`}
              strokeWidth={12}
              styles={buildStyles({
                rotation: 0.3,
                pathColor: '#4659F7',
                textColor: '#0b0c38',
                trailColor: '#fdece8',
                textSize: '18px',
                strokeLinecap: 'round',
              })}
            />
            {/* SVG gradient definition */}
            <svg style={{ height: 0 }}>
              <defs>
                <linearGradient id="gradient" gradientTransform="rotate(90)">
                  <stop offset="0%" stopColor="#4659F7" />
                  <stop offset="100%" stopColor="#4659F7" />
                </linearGradient>
              </defs>
            </svg>
          </div>
       
      </main>
    </div>
  );
};

// TypeScript interface for style object
interface StyleMap {
  [key: string]: React.CSSProperties;
}

const styles: StyleMap = {
 
  main: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    // padding: '50px 20px',
  },
 
  progressWrapper: {
    width: 100,
    height: 110,
    margin: '0 auto',
  },
};

export default DailyActivityprogresssmall;
