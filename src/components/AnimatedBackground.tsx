import React from 'react';
import './AnimatedBackground.css';

const AnimatedBackground: React.FC = () => {
  return (
    <div className="animated-background">
      <div className="floating-shapes">
        {[...Array(6)].map((_, i) => (
          <div key={i} className={`shape shape-${i + 1}`} />
        ))}
      </div>
      <div className="gradient-orbs">
        {[...Array(4)].map((_, i) => (
          <div key={i} className={`orb orb-${i + 1}`} />
        ))}
      </div>
    </div>
  );
};

export default AnimatedBackground;
