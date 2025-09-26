import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function CustomCursor() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [trailPositions, setTrailPositions] = useState<Array<{ x: number; y: number }>>([]);

  useEffect(() => {
    const updateMousePosition = (e: MouseEvent) => {
      const newPosition = { x: e.clientX, y: e.clientY };
      setMousePosition(newPosition);
      
      // Add to trail and limit to 8 positions
      setTrailPositions(prev => {
        const newTrail = [newPosition, ...prev.slice(0, 7)];
        return newTrail;
      });
    };

    window.addEventListener('mousemove', updateMousePosition);
    return () => window.removeEventListener('mousemove', updateMousePosition);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-50 mix-blend-difference">
      {/* Main cursor */}
      <motion.div
        className="absolute w-6 h-6 border border-primary bg-primary/20 rounded-full"
        animate={{ x: mousePosition.x - 12, y: mousePosition.y - 12 }}
        transition={{ type: "spring", damping: 30, stiffness: 500 }}
      />
      
      {/* Trail effect */}
      {trailPositions.map((position, index) => (
        <motion.div
          key={index}
          className="absolute w-2 h-2 bg-primary rounded-full"
          animate={{ 
            x: position.x - 4, 
            y: position.y - 4,
            opacity: 1 - (index * 0.15),
            scale: 1 - (index * 0.1)
          }}
          transition={{ type: "spring", damping: 25, stiffness: 400 }}
        />
      ))}
    </div>
  );
}