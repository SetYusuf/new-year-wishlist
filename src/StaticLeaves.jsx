import React from 'react';
import './StaticLeaves.css';

const StaticLeaves = () => {
  return (
    <>
      <div className="static-leaf top-left">
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M17,8C8,10,5.9,16.17,3.82,21.34L5.71,22l1-2.3A4.49,4.49,0,0,0,8,20C19,20,22,3,22,3,21,5,14,5.25,9,6.25S2,11.5,2,13.5a6.22,6.22,0,0,0,1.75,3.75C7,8,17,8,17,8Z"/>
        </svg>
      </div>
      <div className="static-leaf top-right">
        <svg viewBox="0 0 24 24" fill="currentColor">
           <path d="M17,8C8,10,5.9,16.17,3.82,21.34L5.71,22l1-2.3A4.49,4.49,0,0,0,8,20C19,20,22,3,22,3,21,5,14,5.25,9,6.25S2,11.5,2,13.5a6.22,6.22,0,0,0,1.75,3.75C7,8,17,8,17,8Z"/>
        </svg>
      </div>
      <div className="static-leaf bottom-left">
        <svg viewBox="0 0 24 24" fill="currentColor">
           <path d="M7,5C16,3,19.1,9.17,21.18,14.34L19.29,15l-1-2.3A4.49,4.49,0,0,0,17,13C6,13,3,30,3,30,4,28,11,27.75,16,26.75S23,21.5,23,19.5a6.22,6.22,0,0,0-1.75-3.75C18,25,8,25,8,25Z"/>
        </svg>
      </div>
    </>
  );
};

export default StaticLeaves;
