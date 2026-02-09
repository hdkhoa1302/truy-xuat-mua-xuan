import React, { useEffect, useRef } from 'react';
import { Particle } from '../types';

const ParticleBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;
    
    const particles: Particle[] = [];

    // CONFIGURATION
    const techCount = Math.min(Math.floor((width * height) / 20000), 80); 
    const petalCount = 40; // Số lượng cánh hoa
    const connectionDistance = 150;

    // 1. Initialize Tech Particles (Green Dots & Lines)
    for (let i = 0; i < techCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        size: Math.random() * 2 + 1,
        type: 'tech',
        color: 'rgba(16, 185, 129, 0.6)', // Emerald
        angle: 0,
        swaySpeed: 0
      });
    }

    // 2. Initialize Spring Petals (Pink/White falling petals)
    for (let i = 0; i < petalCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.5, // Gió nhẹ ngang
        vy: Math.random() * 1 + 0.5,     // Rơi xuống
        size: Math.random() * 3 + 2,
        type: 'petal',
        // Random spring colors: Pink (Sakura) or faint warm white
        color: Math.random() > 0.5 ? 'rgba(251, 207, 232, 0.8)' : 'rgba(253, 224, 71, 0.6)', 
        angle: Math.random() * Math.PI * 2,
        swaySpeed: Math.random() * 0.02 + 0.01
      });
    }

    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      
      particles.forEach((p, index) => {
        // UPDATE POSITIONS
        if (p.type === 'tech') {
          // Tech particles bounce off walls
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0 || p.x > width) p.vx *= -1;
          if (p.y < 0 || p.y > height) p.vy *= -1;
        } else {
          // Petal particles fall and sway
          p.x += Math.sin(p.angle) * 0.5 + p.vx; // Sway + wind
          p.y += p.vy; // Gravity
          p.angle += p.swaySpeed;

          // Reset if out of screen (loop)
          if (p.y > height) {
            p.y = -10;
            p.x = Math.random() * width;
          }
          if (p.x > width) p.x = 0;
          if (p.x < 0) p.x = width;
        }

        // DRAW PARTICLES
        if (p.type === 'tech') {
          // Draw Tech Circle
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.fill();

          // Draw Connections (Only between tech particles)
          for (let j = index + 1; j < particles.length; j++) {
            const p2 = particles[j];
            if (p2.type !== 'tech') continue;

            const dx = p.x - p2.x;
            const dy = p.y - p2.y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < connectionDistance) {
              ctx.beginPath();
              ctx.strokeStyle = `rgba(16, 185, 129, ${1 - distance / connectionDistance})`;
              ctx.lineWidth = 0.5;
              ctx.moveTo(p.x, p.y);
              ctx.lineTo(p2.x, p2.y);
              ctx.stroke();
            }
          }
        } else {
          // Draw Petal (Oval shape / Rotated)
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.angle); // Rotate petal as it falls
          ctx.beginPath();
          // Draw an oval
          ctx.ellipse(0, 0, p.size, p.size * 0.6, 0, 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.fill();
          ctx.restore();
        }
      });

      requestAnimationFrame(animate);
    };

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);
    animate();

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      className="fixed top-0 left-0 w-full h-full -z-10 pointer-events-none opacity-50"
    />
  );
};

export default ParticleBackground;