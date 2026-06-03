import { useEffect, useRef } from 'react';

export default function CanvasParticles() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId;
    let particlesArray = [];
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const mouse = {
      x: null,
      y: null,
      radius: 120, // Distance around mouse where links are drawn
    };

    const handleMouseMove = (event) => {
      mouse.x = event.clientX;
      mouse.y = event.clientY;
    };

    const handleMouseLeave = () => {
      mouse.x = null;
      mouse.y = null;
    };

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      initParticles();
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('resize', handleResize);

    // Dynamic color depending on dark/light mode
    const getThemeColors = () => {
      const isLight = document.documentElement.classList.contains('light');
      return {
        particle: isLight ? 'rgba(75, 85, 99, 0.15)' : 'rgba(34, 211, 238, 0.18)',
        line: isLight ? 'rgba(99, 102, 241, 0.08)' : 'rgba(168, 85, 247, 0.12)',
      };
    };

    class Particle {
      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.size = Math.random() * 2 + 1; // size between 1 and 3px
        this.speedX = (Math.random() - 0.5) * 0.4; // very slow drift
        this.speedY = (Math.random() - 0.5) * 0.4;
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;

        // Wrap around screen boundaries
        if (this.x > width) this.x = 0;
        else if (this.x < 0) this.x = width;
        if (this.y > height) this.y = 0;
        else if (this.y < 0) this.y = height;
      }

      draw(colors) {
        ctx.fillStyle = colors.particle;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    const initParticles = () => {
      particlesArray = [];
      const numberOfParticles = Math.floor((width * height) / 9000); // responsive density
      for (let i = 0; i < Math.min(numberOfParticles, 120); i++) {
        particlesArray.push(new Particle());
      }
    };

    const connectParticles = (colors) => {
      for (let a = 0; a < particlesArray.length; a++) {
        for (let b = a + 1; b < particlesArray.length; b++) {
          const dx = particlesArray[a].x - particlesArray[b].x;
          const dy = particlesArray[a].y - particlesArray[b].y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          // Draw line between particles if close
          if (distance < 100) {
            const alpha = (1 - distance / 100) * (document.documentElement.classList.contains('light') ? 0.06 : 0.1);
            ctx.strokeStyle = colors.line.replace(/[\d.]+\)$/, `${alpha})`);
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
            ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
            ctx.stroke();
          }
        }

        // Connect particles to mouse
        if (mouse.x !== null && mouse.y !== null) {
          const dxMouse = particlesArray[a].x - mouse.x;
          const dyMouse = particlesArray[a].y - mouse.y;
          const distanceMouse = Math.sqrt(dxMouse * dxMouse + dyMouse * dyMouse);

          if (distanceMouse < mouse.radius) {
            const alpha = (1 - distanceMouse / mouse.radius) * (document.documentElement.classList.contains('light') ? 0.08 : 0.15);
            ctx.strokeStyle = `rgba(34, 211, 238, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.stroke();
          }
        }
      }
    };

    initParticles();

    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      const colors = getThemeColors();
      
      particlesArray.forEach((particle) => {
        particle.update();
        particle.draw(colors);
      });
      
      connectParticles(colors);
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    // Listen to class changes on documentElement (for light/dark toggle changes)
    const observer = new MutationObserver(() => {
      // Color updates are computed dynamically in animate loop, but we can force clear redraw
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('resize', handleResize);
      observer.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0 block"
    />
  );
}
