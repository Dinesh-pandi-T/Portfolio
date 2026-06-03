import { useEffect, useState } from 'react';

export default function CursorEffect() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [trailPosition, setTrailPosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [isClicked, setIsClicked] = useState(false);
  const [isHidden, setIsHidden] = useState(true);
  const [isMobile, setIsMobile] = useState(true);

  useEffect(() => {
    // Detect mobile/touch devices
    const checkDevice = () => {
      const mobile = window.matchMedia('(pointer: coarse)').matches;
      setIsMobile(mobile);
      if (!mobile) {
        document.documentElement.style.cursor = 'none';
        document.body.style.cursor = 'none';
      }
    };
    
    checkDevice();

    if (isMobile) return;

    const handleMouseMove = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
      setIsHidden(false);
    };

    const handleMouseDown = () => setIsClicked(true);
    const handleMouseUp = () => setIsClicked(false);
    const handleMouseLeave = () => setIsHidden(true);
    const handleMouseEnter = () => setIsHidden(false);

    // Dynamic hover handler for links, buttons, and input fields
    const handleMouseOver = (e) => {
      const target = e.target;
      const isClickable = 
        target.tagName === 'A' || 
        target.tagName === 'BUTTON' || 
        target.closest('a') || 
        target.closest('button') ||
        target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.classList.contains('clickable') ||
        target.getAttribute('role') === 'button';
      
      setIsHovered(!!isClickable);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('mouseover', handleMouseOver);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      
      document.documentElement.style.cursor = '';
      document.body.style.cursor = '';
    };
  }, [isMobile]);

  // Handle trailing outer circle interpolation
  useEffect(() => {
    if (isMobile || isHidden) return;

    let animFrame;
    const followMouse = () => {
      setTrailPosition((prev) => {
        const dx = position.x - prev.x;
        const dy = position.y - prev.y;
        // Adjust standard speed (0.15 is smooth delay)
        const easingFactor = 0.15;
        return {
          x: prev.x + dx * easingFactor,
          y: prev.y + dy * easingFactor,
        };
      });
      animFrame = requestAnimationFrame(followMouse);
    };

    followMouse();
    return () => cancelAnimationFrame(animFrame);
  }, [position, isHidden, isMobile]);

  if (isMobile || isHidden) return null;

  return (
    <>
      <div
        className="cursor-dot"
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
          transform: `translate(-50%, -50%) scale(${isClicked ? 0.8 : isHovered ? 1.5 : 1})`,
          backgroundColor: isHovered ? '#a855f7' : '#22d3ee',
        }}
      />
      <div
        className="cursor-outline"
        style={{
          left: `${trailPosition.x}px`,
          top: `${trailPosition.y}px`,
          transform: `translate(-50%, -50%) scale(${isClicked ? 0.9 : isHovered ? 1.8 : 1})`,
          borderColor: isHovered ? '#c084fc' : 'rgba(34, 211, 238, 0.6)',
          opacity: isClicked ? 0.9 : 0.6,
        }}
      />
    </>
  );
}
