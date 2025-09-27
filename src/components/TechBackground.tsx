import React, { useEffect, useRef } from 'react';

interface Cube {
  x: number;
  y: number;
  z: number;
  rotationX: number;
  rotationY: number;
  rotationZ: number;
  size: number;
  opacity: number;
  speed: number;
}

interface NeuralNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  connections: number[];
}

export const TechBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const cubesRef = useRef<Cube[]>([]);
  const nodesRef = useRef<NeuralNode[]>([]);
  const animationRef = useRef<number>();
  const mouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const initCubes = () => {
      const cubes: Cube[] = [];
      const cubeCount = 8;
      
      for (let i = 0; i < cubeCount; i++) {
        cubes.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          z: Math.random() * 1000,
          rotationX: Math.random() * Math.PI * 2,
          rotationY: Math.random() * Math.PI * 2,
          rotationZ: Math.random() * Math.PI * 2,
          size: 40 + Math.random() * 60,
          opacity: 0.1 + Math.random() * 0.3,
          speed: 0.5 + Math.random() * 1
        });
      }
      
      cubesRef.current = cubes;
    };

    const initNeuralNetwork = () => {
      const nodes: NeuralNode[] = [];
      const nodeCount = 25;
      
      for (let i = 0; i < nodeCount; i++) {
        nodes.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.5,
          vy: (Math.random() - 0.5) * 0.5,
          connections: []
        });
      }
      
      // Create connections between nearby nodes
      nodes.forEach((node, i) => {
        nodes.forEach((otherNode, j) => {
          if (i !== j) {
            const distance = Math.sqrt(
              Math.pow(node.x - otherNode.x, 2) + Math.pow(node.y - otherNode.y, 2)
            );
            if (distance < 150 && Math.random() > 0.7) {
              node.connections.push(j);
            }
          }
        });
      });
      
      nodesRef.current = nodes;
    };

    const drawCube = (cube: Cube) => {
      const { x, y, size, rotationX, rotationY, rotationZ, opacity } = cube;
      
      ctx.save();
      ctx.translate(x, y);
      ctx.globalAlpha = opacity;
      
      // Create 3D cube effect with multiple faces
      const faces = [
        { color: '#60a5fa', offset: { x: 0, y: 0 } },
        { color: '#3b82f6', offset: { x: 10, y: -10 } },
        { color: '#1d4ed8', offset: { x: -10, y: 10 } }
      ];
      
      faces.forEach((face, index) => {
        ctx.save();
        ctx.rotate(rotationX + rotationY + rotationZ + index * 0.1);
        
        // Glass effect
        const gradient = ctx.createLinearGradient(-size/2, -size/2, size/2, size/2);
        gradient.addColorStop(0, face.color + '40');
        gradient.addColorStop(0.5, face.color + '20');
        gradient.addColorStop(1, face.color + '60');
        
        ctx.fillStyle = gradient;
        ctx.strokeStyle = face.color + '80';
        ctx.lineWidth = 1;
        
        // Draw cube face
        ctx.fillRect(-size/2 + face.offset.x, -size/2 + face.offset.y, size, size);
        ctx.strokeRect(-size/2 + face.offset.x, -size/2 + face.offset.y, size, size);
        
        // Add inner glow
        ctx.shadowBlur = 20;
        ctx.shadowColor = face.color;
        ctx.strokeRect(-size/2 + face.offset.x, -size/2 + face.offset.y, size, size);
        
        ctx.restore();
      });
      
      ctx.restore();
    };

    const drawNeuralNetwork = () => {
      const nodes = nodesRef.current;
      const mouse = mouseRef.current;
      
      // Draw connections
      nodes.forEach((node, i) => {
        node.connections.forEach(connectionIndex => {
          const connectedNode = nodes[connectionIndex];
          if (connectedNode) {
            const distance = Math.sqrt(
              Math.pow(node.x - connectedNode.x, 2) + Math.pow(node.y - connectedNode.y, 2)
            );
            
            // Mouse interaction effect
            const mouseDistance = Math.sqrt(
              Math.pow(mouse.x - (node.x + connectedNode.x) / 2, 2) + 
              Math.pow(mouse.y - (node.y + connectedNode.y) / 2, 2)
            );
            
            const intensity = Math.max(0, 1 - mouseDistance / 200);
            
            ctx.save();
            ctx.globalAlpha = 0.2 + intensity * 0.6;
            ctx.strokeStyle = `hsl(${220 + intensity * 40}, 70%, ${50 + intensity * 30}%)`;
            ctx.lineWidth = 1 + intensity * 2;
            
            // Animated pulse effect
            const time = Date.now() * 0.001;
            const pulse = Math.sin(time + i * 0.5) * 0.5 + 0.5;
            ctx.globalAlpha *= 0.3 + pulse * 0.4;
            
            ctx.beginPath();
            ctx.moveTo(node.x, node.y);
            ctx.lineTo(connectedNode.x, connectedNode.y);
            ctx.stroke();
            ctx.restore();
          }
        });
      });
      
      // Draw nodes
      nodes.forEach((node, i) => {
        const mouseDistance = Math.sqrt(
          Math.pow(mouse.x - node.x, 2) + Math.pow(mouse.y - node.y, 2)
        );
        const intensity = Math.max(0, 1 - mouseDistance / 150);
        
        ctx.save();
        ctx.globalAlpha = 0.4 + intensity * 0.6;
        
        // Outer glow
        const gradient = ctx.createRadialGradient(node.x, node.y, 0, node.x, node.y, 15 + intensity * 10);
        gradient.addColorStop(0, `hsl(${200 + intensity * 60}, 80%, ${60 + intensity * 20}%)`);
        gradient.addColorStop(0.7, `hsl(${200 + intensity * 60}, 80%, ${30 + intensity * 20}%)`);
        gradient.addColorStop(1, 'transparent');
        
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(node.x, node.y, 15 + intensity * 10, 0, Math.PI * 2);
        ctx.fill();
        
        // Inner core
        ctx.fillStyle = `hsl(${180 + intensity * 80}, 90%, ${70 + intensity * 20}%)`;
        ctx.beginPath();
        ctx.arc(node.x, node.y, 3 + intensity * 3, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.restore();
      });
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      const time = Date.now() * 0.001;
      
      // Update and draw cubes
      cubesRef.current.forEach(cube => {
        cube.rotationX += 0.005 * cube.speed;
        cube.rotationY += 0.008 * cube.speed;
        cube.rotationZ += 0.003 * cube.speed;
        
        // Floating animation
        cube.y += Math.sin(time + cube.x * 0.001) * 0.5;
        cube.x += Math.cos(time + cube.y * 0.001) * 0.3;
        
        // Boundary wrapping
        if (cube.x > canvas.width + 100) cube.x = -100;
        if (cube.x < -100) cube.x = canvas.width + 100;
        if (cube.y > canvas.height + 100) cube.y = -100;
        if (cube.y < -100) cube.y = canvas.height + 100;
        
        drawCube(cube);
      });
      
      // Update neural network
      nodesRef.current.forEach(node => {
        node.x += node.vx;
        node.y += node.vy;
        
        // Boundary bounce
        if (node.x <= 0 || node.x >= canvas.width) node.vx *= -1;
        if (node.y <= 0 || node.y >= canvas.height) node.vy *= -1;
        
        // Keep within bounds
        node.x = Math.max(0, Math.min(canvas.width, node.x));
        node.y = Math.max(0, Math.min(canvas.height, node.y));
      });
      
      drawNeuralNetwork();
      
      animationRef.current = requestAnimationFrame(animate);
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };

    const handleResize = () => {
      resizeCanvas();
      initCubes();
      initNeuralNetwork();
    };

    resizeCanvas();
    initCubes();
    initNeuralNetwork();
    animate();

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ background: 'transparent' }}
    />
  );
};