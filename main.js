/**
 * main.js - Interactive Scripts for Portfolio
 */

document.addEventListener('DOMContentLoaded', () => {
  initTerminal();
  initCanvasNetwork();
  initMobileMenu();
  initScrollEffects();
});

/* ==========================================================================
   Terminal Typing Effect
   ========================================================================== */
const terminalLines = [
  { text: "┌──(sasse㉿kali)-[~]", class: "term-prompt" },
  { text: "└─$ whoami", class: "term-cmd", prefix: "└─$ ", type: true },
  { text: "Étudiant Pentester | Spécialité Web Security", class: "term-highlight" },
  { text: "", class: "" },
  { text: "└─$ cat skills.txt", class: "term-cmd", prefix: "└─$ ", type: true },
  { text: "OS     Kali Linux # env principal", class: "term-out" },
  { text: "Tools  Burp Suite, Nmap, Metasploit...", class: "term-highlight" },
  { text: "Lang   Python, Java, PHP, C++", class: "term-out" },
  { text: "", class: "" },
  { text: "└─$ ls machines/", class: "term-cmd", prefix: "└─$ ", type: true },
  { text: "mr-robot.ova  dc-1.ova  dc-2.ova", class: "term-out" },
  { text: "kioptrix-1.ova  kioptrix-2.ova  dc-3.ova", class: "term-out" },
  { text: "└─$ _", class: "term-prompt", blinking: true }
];

async function initTerminal() {
  const terminalBody = document.getElementById('terminal-body');
  if (!terminalBody) return;
  
  terminalBody.innerHTML = '';
  
  const typeText = async (element, text, speed = 50) => {
    for (let i = 0; i < text.length; i++) {
      element.innerHTML += text.charAt(i);
      await new Promise(r => setTimeout(r, speed));
    }
  };
  
  for (const line of terminalLines) {
    const span = document.createElement('span');
    span.className = `term-line ${line.class}`;
    
    if (line.blinking) {
      span.innerHTML = line.text.replace('_', '<span class="blinking-cursor" style="display:inline-block; vertical-align: middle;"></span>');
      terminalBody.appendChild(span);
      break;
    }
    
    terminalBody.appendChild(span);
    
    if (line.type) {
      span.innerHTML = `<span class="term-prompt">${line.prefix}</span>`;
      const cmdText = line.text.replace(line.prefix, '');
      await typeText(span, cmdText, 40);
      await new Promise(r => setTimeout(r, 400));
    } else {
      span.innerHTML = line.text;
      await new Promise(r => setTimeout(r, 150));
    }
  }
}

/* ==========================================================================
   Canvas Network Animation (Particles)
   ========================================================================== */
function initCanvasNetwork() {
  const canvas = document.getElementById('networkCanvas');
  if (!canvas) return;
  
  const ctx = canvas.getContext('2d');
  let width = canvas.width = window.innerWidth;
  let height = canvas.height = window.innerHeight;
  
  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });
  
  const particles = [];
  const particleCount = Math.min(Math.floor(window.innerWidth / 10), 100); // Responsive count
  
  class Particle {
    constructor() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.vx = (Math.random() - 0.5) * 0.5;
      this.vy = (Math.random() - 0.5) * 0.5;
      this.radius = Math.random() * 1.5 + 0.5;
    }
    
    update() {
      this.x += this.vx;
      this.y += this.vy;
      
      // Bounce off edges
      if (this.x < 0 || this.x > width) this.vx *= -1;
      if (this.y < 0 || this.y > height) this.vy *= -1;
    }
    
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(0, 242, 254, 0.5)'; // Cyan particles
      ctx.fill();
    }
  }
  
  for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
  }
  
  function animate() {
    ctx.clearRect(0, 0, width, height);
    
    for (let i = 0; i < particles.length; i++) {
      particles[i].update();
      particles[i].draw();
      
      // Draw lines between close particles
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        
        if (dist < 120) {
          ctx.beginPath();
          ctx.strokeStyle = `rgba(255, 51, 68, ${0.2 - dist/600})`; // Red lines with opacity based on distance
          ctx.lineWidth = 0.5;
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
    }
    
    requestAnimationFrame(animate);
  }
  
  animate();
}

/* ==========================================================================
   Mobile Menu
   ========================================================================== */
function initMobileMenu() {
  const hamburger = document.querySelector('.hamburger');
  const mobileMenu = document.querySelector('.mobile-menu');
  const links = document.querySelectorAll('.mobile-menu a');
  
  if (!hamburger || !mobileMenu) return;
  
  hamburger.addEventListener('click', () => {
    const isVisible = mobileMenu.style.display === 'flex';
    mobileMenu.style.display = isVisible ? 'none' : 'flex';
  });
  
  links.forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.style.display = 'none';
    });
  });
}

/* ==========================================================================
   Navbar Scroll Effect
   ========================================================================== */
function initScrollEffects() {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;
  
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.style.background = 'rgba(6, 6, 8, 0.95)';
      navbar.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.5)';
    } else {
      navbar.style.background = 'rgba(6, 6, 8, 0.8)';
      navbar.style.boxShadow = 'none';
    }
  });
}
