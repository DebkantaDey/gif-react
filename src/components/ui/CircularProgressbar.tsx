import React from 'react';
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';

interface CircularProgressProps {
  Cwidth?: number;
  Cheight?: number;
}

const CircularProgress: React.FC<CircularProgressProps> = ({ Cwidth = 80, Cheight = 80 }) => {
  const percentage: number = 40;

  return (
    <div style={styles.page}>
      {/* <header style={styles.header}>
        <h1>Progress Tracker</h1>
      </header> */}

      <main style={styles.main}>
        
          {/* <h2 style={styles.cardTitle}>Task Completion</h2> */}
          <div style={{
            width: Cwidth,
            height: Cheight,
            margin: '0 auto'
          }}>
            <CircularProgressbar
              value={percentage}
              text={`${percentage}%`}
              strokeWidth={12}
              styles={buildStyles({
                rotation: 0.5,
                pathColor: 'url(#gradient)',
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
                  <stop offset="0%" stopColor="#ff512f" />
                  <stop offset="100%" stopColor="#dd2476" />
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
 
  // progressWrapper: {
  //   width: 80,
  //   height: 80,
  //   margin: '0 auto',
  // },
};

export default CircularProgress;
