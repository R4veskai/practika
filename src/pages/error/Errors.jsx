import React from 'react';
import './error.css';

function Error() {
  return (
      <div className="error-container">
      <div className="error-images">
        <img 
          src="./assets/img/Error404/4.png" 
          alt="цифра 4" 
          className="error-image"
        />
        <img 
          src="./assets/img/Error404/404.png" 
          alt="кактус" 
          className="error-image"
        />
        <img 
          src="./assets/img/Error404/4.png" 
          alt="цифра 4" 
          className="error-image"
        />
      </div>
      <h1 className="error-title">Page Not Found</h1>
      <p className="error-text">
        We’re sorry, the page you requested could not be found.
        Please go back to the homepage.
      </p>
      
      <div className="error-actions">
        <button 
          className="error-button primary"
          onClick={() => window.location.href = '/'}
        >Go Home
        </button>
      </div>
    </div>
  );
}

export default Error;