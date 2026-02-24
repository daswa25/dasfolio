// import logo from './logo.svg';
import './App.css';
import Card from './components/Card'
import Head from './components/Head'
import Skills from './components/Skills'
import React, { useRef, useEffect, useState } from 'react';
// import BootstrapCard from './components/BootstrapCard';

function App() {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    console.log(Math.random() * canvas.width);
    console.log(Math.random() * canvas.height);
    console.log("X" + (Math.random() - 0.5) * 2);
    console.log("Y" + (Math.random() - 0.5) * 2);
    let mouse = {
      x: 0,
      y: 0,
      radius: 120
    }
    function handleMouseMove(event) {
      mouse.x = event.x;
      mouse.y = event.y;
    }
    function handleResize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    //Particles per frame
    const particles = [];
    for (var i = 0; i < 150; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        dx: (Math.random() - 0.5) * 2,
        dy: (Math.random() - 0.5) * 2,
      });
    }

    console.log(particles);

    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach(particle => {
        particle.x += particle.dx;
        particle.y += particle.dy;
        if (particle.x > canvas.width || particle.x < 0) {
          particle.dx = -particle.dx;
        }
        if (particle.y > canvas.height || particle.y < 0) {
          particle.dy = -particle.dy;
        }
        if (mouse.x != null && mouse.y != null) {
          let dx = mouse.x - particle.x;
          let dy = mouse.y - particle.y;
          let distance = Math.sqrt(dx * dx + dy * dy);
          if (distance > 0 && distance < mouse.radius) {
            let force = (mouse.radius - distance) / mouse.radius;
            let directionx = dx / distance;
            let directiony = dy / distance;
            particle.x += directionx * force * 2;
            particle.y += directiony * force * 2;
          }
        }
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, 3, 0, Math.PI * 2);
        ctx.fillStyle = "white";
        ctx.fill();
        console.log(Math.PI * 2);

      });
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          let dx = particles[i].x - particles[j].x;
          let dy = particles[i].y - particles[j].y;
          let distance = Math.sqrt(dx * dx + dy * dy);
          if (distance < 100) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(255,255,255,${1 - distance / 100})`;
            ctx.lineWidth = 0.5;
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }

      }
      animationFrameId = requestAnimationFrame(animate);

    }
    animate()
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
    };
  }, [])



  return (<div className='container cursor'>
    <canvas ref={canvasRef} id='neural-canvas'></canvas>
    <span className='marquee'>Uk's Summer Sales</span>
    <Head></Head>
    <Card></Card>
    <Skills></Skills>
    {/* <BootstrapCard /> */}
  </div>

  )

}

export default App;
