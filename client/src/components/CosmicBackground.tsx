import { useEffect, useRef } from "react";

interface CosmicBackgroundProps {
  intensity?: number; // 0-1, controls animation speed and energy
}

export function CosmicBackground({ intensity = 0.5 }: CosmicBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    // Animation state
    let animationFrameId: number;
    let time = 0;

    // Generate stars
    const stars: Array<{ x: number; y: number; radius: number; opacity: number }> = [];
    for (let i = 0; i < 200; i++) {
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 1.5,
        opacity: Math.random() * 0.5 + 0.3,
      });
    }

    // Lightning bolt generator
    function generateLightning(
      x: number,
      y: number,
      length: number,
      angle: number,
      depth: number
    ): Array<{ x: number; y: number }> {
      const points: Array<{ x: number; y: number }> = [{ x, y }];

      let currentX = x;
      let currentY = y;
      let currentAngle = angle;

      for (let i = 0; i < length; i++) {
        currentAngle += (Math.random() - 0.5) * 0.3;
        currentX += Math.cos(currentAngle) * 10;
        currentY += Math.sin(currentAngle) * 10;
        points.push({ x: currentX, y: currentY });

        if (Math.random() < 0.1 && depth > 0) {
          const branch = generateLightning(
            currentX,
            currentY,
            Math.floor(length * 0.6),
            currentAngle + (Math.random() - 0.5) * 1,
            depth - 1
          );
          points.push(...branch);
        }
      }

      return points;
    }

    // Animation loop
    const animate = () => {
      time += intensity * 0.016; // Delta time approximation

      // Clear with dark space background
      const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
      gradient.addColorStop(0, "#0a0e27");
      gradient.addColorStop(0.5, "#1a0a3e");
      gradient.addColorStop(1, "#0a0e27");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw stars with twinkling
      ctx.fillStyle = "#ffffff";
      stars.forEach((star) => {
        const twinkle = Math.sin(time * 2 + star.x * 0.001) * 0.3 + 0.7;
        ctx.globalAlpha = star.opacity * twinkle;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.globalAlpha = 1;

      // Draw animated lightning bolts
      const boltCount = Math.floor(2 + intensity * 3);
      for (let i = 0; i < boltCount; i++) {
        const boltTime = (time * 0.3 + i * (Math.PI * 2) / boltCount) % (Math.PI * 2);
        const boltOpacity = Math.max(0, Math.sin(boltTime) * 0.8);

        if (boltOpacity > 0.1) {
          const startX = canvas.width * 0.5 + Math.sin(time * 0.5 + i) * canvas.width * 0.3;
          const startY = canvas.height * 0.3;
          const angle = Math.atan2(canvas.height * 0.5, 0);

          const lightning = generateLightning(startX, startY, 15, angle, 3);

          // Draw main bolt
          ctx.strokeStyle = `rgba(100, 150, 255, ${boltOpacity * 0.8})`;
          ctx.lineWidth = 3;
          ctx.lineCap = "round";
          ctx.lineJoin = "round";
          ctx.beginPath();
          ctx.moveTo(lightning[0].x, lightning[0].y);
          lightning.forEach((point) => ctx.lineTo(point.x, point.y));
          ctx.stroke();

          // Draw glow
          ctx.strokeStyle = `rgba(150, 100, 255, ${boltOpacity * 0.4})`;
          ctx.lineWidth = 8;
          ctx.beginPath();
          ctx.moveTo(lightning[0].x, lightning[0].y);
          lightning.forEach((point) => ctx.lineTo(point.x, point.y));
          ctx.stroke();

          // Draw bright core
          ctx.strokeStyle = `rgba(200, 200, 255, ${boltOpacity})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(lightning[0].x, lightning[0].y);
          lightning.forEach((point) => ctx.lineTo(point.x, point.y));
          ctx.stroke();
        }
      }

      // Draw energy particles
      ctx.fillStyle = `rgba(100, 150, 255, 0.3)`;
      for (let i = 0; i < 30; i++) {
        const x = canvas.width * 0.5 + Math.sin(time * 0.3 + i) * canvas.width * 0.2;
        const y = canvas.height * 0.5 + Math.cos(time * 0.4 + i * 0.5) * canvas.height * 0.2;
        const size = Math.sin(time * 0.5 + i) * 2 + 3;
        ctx.beginPath();
        ctx.arc(x, y, size, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw dimensional rift effect
      ctx.strokeStyle = `rgba(150, 100, 255, ${0.3 + Math.sin(time * 0.2) * 0.2})`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (let i = 0; i < 100; i++) {
        const angle = (i / 100) * Math.PI * 2;
        const radius = 150 + Math.sin(time * 0.3 + i * 0.1) * 50;
        const x = canvas.width * 0.5 + Math.cos(angle) * radius;
        const y = canvas.height * 0.5 + Math.sin(angle) * radius;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.stroke();

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", resizeCanvas);
    };
  }, [intensity]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full"
      style={{ zIndex: 0 }}
    />
  );
}
