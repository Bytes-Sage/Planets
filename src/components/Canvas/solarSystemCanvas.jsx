import React, { useRef, useEffect, useState } from 'react';

export const SolarSystemCanvas = ({ 
  planets, 
  rotation, 
  speed, 
  selectedPlanet, 
  isPlaying, 
  animationRef,
  setRotation,
  onPlanetClick 
}) => {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const [dimensions, setDimensions] = useState({ width: 1000, height: 700 });

  useEffect(() => {
    const updateDimensions = () => {
      if (containerRef.current) {
        const container = containerRef.current;
        const width = Math.min(container.clientWidth - 32, 1200);
        const height = Math.min(window.innerHeight * 0.6, 700);
        setDimensions({ width, height });
      }
    };

    updateDimensions();
    window.addEventListener('resize', updateDimensions);
    return () => window.removeEventListener('resize', updateDimensions);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    
    // Scale factor for responsive sizing
    const scaleFactor = Math.min(dimensions.width / 1000, dimensions.height / 700);

    const drawStars = () => {
      for (let i = 0; i < 200; i++) {
        const x = (i * 123) % canvas.width;
        const y = (i * 456) % canvas.height;
        const size = (i % 3) * 0.5;
        ctx.fillStyle = `rgba(255, 255, 255, ${0.3 + (i % 5) * 0.15})`;
        ctx.beginPath();
        ctx.arc(x, y, size, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const drawSun = () => {
      const sunSize = 35 * scaleFactor;
      const gradient = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, sunSize);
      gradient.addColorStop(0, '#FFF4E6');
      gradient.addColorStop(0.5, '#FFD93D');
      gradient.addColorStop(1, '#FF6B35');
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(centerX, centerY, sunSize, 0, Math.PI * 2);
      ctx.fill();

      ctx.shadowBlur = 40 * scaleFactor;
      ctx.shadowColor = '#FFD93D';
      ctx.beginPath();
      ctx.arc(centerX, centerY, sunSize, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;
    };

    const drawPlanet = (planet, idx) => {
      const angle = (rotation * planet.speed * speed) * (Math.PI / 180);
      const distance = planet.distance * scaleFactor;
      const size = planet.size * scaleFactor;
      const x = centerX + Math.cos(angle) * distance;
      const y = centerY + Math.sin(angle) * distance;

      ctx.fillStyle = planet.color;
      ctx.beginPath();
      ctx.arc(x, y, size, 0, Math.PI * 2);
      ctx.fill();

      if (selectedPlanet === idx) {
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(x, y, size + 5, 0, Math.PI * 2);
        ctx.stroke();
      }

      if (planet.name === 'Saturn') {
        ctx.strokeStyle = 'rgba(250, 213, 165, 0.6)';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.ellipse(x, y, size + 8, size + 3, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
    };

    const drawOrbit = (planet) => {
      const distance = planet.distance * scaleFactor;
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(centerX, centerY, distance, 0, Math.PI * 2);
      ctx.stroke();
    };

    const draw = () => {
      ctx.fillStyle = '#0a0e27';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      drawStars();
      drawSun();

      planets.forEach((planet, idx) => {
        drawOrbit(planet);
        drawPlanet(planet, idx);
      });
    };

    const animate = () => {
      draw();
      if (isPlaying) {
        setRotation(r => r + 0.5);
      }
      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [rotation, isPlaying, speed, selectedPlanet, planets, animationRef, setRotation, dimensions]);

  const handleCanvasClick = (e) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const scaleFactor = Math.min(dimensions.width / 1000, dimensions.height / 700);

    let clicked = null;
    planets.forEach((planet, idx) => {
      const angle = (rotation * planet.speed * speed) * (Math.PI / 180);
      const distance = planet.distance * scaleFactor;
      const size = planet.size * scaleFactor;
      const px = centerX + Math.cos(angle) * distance;
      const py = centerY + Math.sin(angle) * distance;
      const dist = Math.sqrt((x - px) ** 2 + (y - py) ** 2);
      
      if (dist <= size + 5) {
        clicked = idx;
      }
    });

    onPlanetClick(clicked);
  };

  return (
    <div ref={containerRef} className="w-full flex justify-center">
      <canvas
        ref={canvasRef}
        width={dimensions.width}
        height={dimensions.height}
        onClick={handleCanvasClick}
        className="border-2 border-slate-700 rounded-lg cursor-pointer shadow-2xl max-w-full"
      />
    </div>
  );
};