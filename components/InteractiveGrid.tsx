import React, { useEffect, useRef } from 'react';

const InteractiveGrid: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Create grid lines with fixed positions (more performant)
    const createGrid = () => {
      container.innerHTML = '';
      
      // Create 20 horizontal lines and 20 vertical lines
      for (let i = 0; i < 20; i++) {
        const horizontalLine = document.createElement('div');
        horizontalLine.className = 'grid-line';
        horizontalLine.style.top = `${i * 50}px`;
        container.appendChild(horizontalLine);
        
        const verticalLine = document.createElement('div');
        verticalLine.className = 'grid-line vertical';
        verticalLine.style.left = `${i * 50}px`;
        container.appendChild(verticalLine);
      }
    };

    createGrid();
    
    // Mouse move effect with optimized performance
    let animationFrameId: number;
    let mouseX = 0;
    let mouseY = 0;
    let isActive = false;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      isActive = true;
      
      if (!animationFrameId) {
        animationFrameId = requestAnimationFrame(updateGrid);
      }
    };

    const updateGrid = () => {
      const lines = container.querySelectorAll('.grid-line');
      
      lines.forEach((line) => {
        const rect = line.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        
        // Simplified distance calculation
        const dx = mouseX - centerX;
        const dy = mouseY - centerY;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance < 150) {
          const opacity = Math.max(0.3, 1 - distance / 150);
          (line as HTMLElement).style.opacity = String(opacity);
        } else {
          (line as HTMLElement).style.opacity = '0.3';
        }
      });

      if (isActive) {
        animationFrameId = requestAnimationFrame(updateGrid);
      } else {
        animationFrameId = 0;
      }
    };

    const handleMouseLeave = () => {
      isActive = false;
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
        animationFrameId = 0;
      }
      
      // Reset all lines to default opacity
      const lines = container.querySelectorAll('.grid-line');
      lines.forEach(line => {
        (line as HTMLElement).style.opacity = '0.3';
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);

    // Cleanup
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
    };
  }, []);

  return <div className="interactive-grid" ref={containerRef}></div>;
};

export default InteractiveGrid;
