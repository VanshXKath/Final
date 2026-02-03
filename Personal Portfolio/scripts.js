/* ====================================================
   VANSH SINGLA - PORTFOLIO SCRIPTS
   ==================================================== */

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Initialize Visual Canvas Effects
    new CodeRain('codeRainCanvas');
    new CandlestickChart('candlestickChart');
    
    // 2. Initialize Python Terminal Animation
    new PythonConsole('pythonTerminal');
    
    // 3. Initialize UI Components
    initMarketTicker();
    initScrollAnimations();
    initNavigation();
    
    // 4. Update Footer Year
    const yearSpan = document.getElementById('year');
    if(yearSpan) yearSpan.textContent = new Date().getFullYear();
});


/* ====================================================
   PYTHON TERMINAL ANIMATION CLASS
   ==================================================== */
class PythonConsole {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        if (!this.container) return;
        
        // The Python Script Sequence
        this.steps = [
            { type: 'code', text: 'import numpy as np' },
            { type: 'code', text: 'import market_data as md' },
            { type: 'code', text: 'data = md.get_price("NIFTY")' },
            { type: 'code', text: 'print(f"Current Level: {data}")' },
            { type: 'output', text: 'Current Level: 24,850.45' },
            { type: 'code', text: 'signal = md.analyze_trend(data)' },
            { type: 'output', text: '>> TREND DETECTED: BULLISH 🚀' }
        ];
        
        this.currentStep = 0;
        this.init();
    }

    init() {
        this.container.innerHTML = ''; // Clear terminal
        this.runNextStep();
    }

    async runNextStep() {
        // If finished, wait 5 seconds then restart
        if (this.currentStep >= this.steps.length) {
            setTimeout(() => {
                this.currentStep = 0;
                this.init();
            }, 5000);
            return;
        }

        const step = this.steps[this.currentStep];
        const line = document.createElement('div');
        
        if (step.type === 'code') {
            line.className = 'code-line';
            // 1. Create Prompt (>>>)
            const prompt = document.createElement('span');
            prompt.className = 'prompt';
            prompt.innerHTML = '>>> ';
            
            // 2. Create Code Span
            const codeSpan = document.createElement('span');
            codeSpan.className = 'cmd';
            
            line.appendChild(prompt);
            line.appendChild(codeSpan);
            this.container.appendChild(line);
            
            // 3. Type the code character by character
            await this.typeText(codeSpan, step.text);
            
        } else {
            // Output lines (Instant appearance)
            line.className = 'code-result';
            line.textContent = step.text;
            
            // Color logic for specific words
            if (step.text.includes('BULLISH')) line.style.color = '#10b981'; // Green
            else if (step.text.includes('BEARISH')) line.style.color = '#ef4444'; // Red
            
            this.container.appendChild(line);
            await this.wait(600); // Pause to read output
        }

        // Keep scrolled to bottom
        this.container.scrollTop = this.container.scrollHeight;
        
        this.currentStep++;
        this.runNextStep();
    }

    typeText(element, text) {
        return new Promise(resolve => {
            let i = 0;
            // Typing speed (lower = faster)
            const interval = setInterval(() => {
                element.textContent += text.charAt(i);
                i++;
                if (i >= text.length) {
                    clearInterval(interval);
                    setTimeout(resolve, 300); // Slight pause after typing line
                }
            }, 40); 
        });
    }

    wait(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}


/* ====================================================
   BACKGROUND EFFECT: CANDLESTICK CHART
   ==================================================== */
class CandlestickChart {
    constructor(id) {
        this.canvas = document.getElementById(id);
        if(!this.canvas) return;
        this.ctx = this.canvas.getContext('2d');
        this.candles = [];
        this.resize();
        this.initCandles();
        window.addEventListener('resize', () => this.resize());
        this.animate();
    }
    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }
    initCandles() {
        for(let i=0; i<40; i++) this.candles.push(this.createCandle(i * (this.canvas.width/40)));
    }
    createCandle(x) {
        return {
            x: x, y: this.canvas.height/2 + (Math.random()-0.5)*200,
            w: (this.canvas.width/40)*0.5, h: Math.random()*80+20,
            green: Math.random()>0.5, speed: 0.5
        };
    }
    animate() {
        this.ctx.clearRect(0,0,this.canvas.width,this.canvas.height);
        this.candles.forEach(c => {
            // Opacity 0.3 = Middle Ground Visibility
            const col = c.green ? 'rgba(0,255,136,0.3)' : 'rgba(239,68,68,0.3)';
            this.ctx.fillStyle = col; this.ctx.strokeStyle = col;
            this.ctx.fillRect(c.x, c.y-c.h/2, c.w, c.h);
            this.ctx.beginPath(); this.ctx.moveTo(c.x+c.w/2, c.y-c.h/2-10);
            this.ctx.lineTo(c.x+c.w/2, c.y+c.h/2+10); this.ctx.stroke();
            c.x -= c.speed;
            if(c.x < -c.w) { c.x = this.canvas.width; c.y = this.canvas.height/2 + (Math.random()-0.5)*200; }
        });
        requestAnimationFrame(() => this.animate());
    }
}


/* ====================================================
   BACKGROUND EFFECT: CODE RAIN
   ==================================================== */
class CodeRain {
    constructor(id) {
        this.canvas = document.getElementById(id);
        if(!this.canvas) return;
        this.ctx = this.canvas.getContext('2d');
        this.chars = '01XYZABC';
        this.resize();
        window.addEventListener('resize', () => this.resize());
        this.animate();
    }
    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
        this.cols = this.canvas.width / 14;
        this.drops = Array(Math.floor(this.cols)).fill(1);
    }
    animate() {
        this.ctx.fillStyle = 'rgba(10,10,10,0.05)';
        this.ctx.fillRect(0,0,this.canvas.width,this.canvas.height);
        this.ctx.font = '14px monospace';
        for(let i=0; i<this.drops.length; i++) {
            const txt = this.chars[Math.floor(Math.random()*this.chars.length)];
            // Cyan or Green text
            this.ctx.fillStyle = Math.random() > 0.9 ? '#00d4ff' : 'rgba(0,255,136,0.3)';
            this.ctx.fillText(txt, i*14, this.drops[i]*14);
            if(this.drops[i]*14 > this.canvas.height && Math.random() > 0.975) this.drops[i]=0;
            this.drops[i]++;
        }
        requestAnimationFrame(() => this.animate());
    }
}


/* ====================================================
   MARKET TICKER LOGIC
   ==================================================== */
function initMarketTicker() {
    const tickerContainer = document.getElementById('marketTicker');
    if(!tickerContainer) return;

    // Indian Market Data
    const data = [
        { sym: 'NIFTY 50', val: '22,450', chg: '+1.2%', up: true },
        { sym: 'SENSEX', val: '73,500', chg: '+0.9%', up: true },
        { sym: 'BANKNIFTY', val: '47,800', chg: '+0.8%', up: true },
        { sym: 'BTC/USD', val: '$64,200', chg: '-0.5%', up: false },
    ];

    data.forEach(item => {
        const div = document.createElement('div');
        div.className = 'ticker-item';
        div.innerHTML = `
            <span style="color:#fff; font-weight:bold">${item.sym}</span> 
            ${item.val} 
            <span class="${item.up ? 'val-up' : 'val-down'}">${item.chg}</span>
        `;
        tickerContainer.appendChild(div);
    });
}


/* ====================================================
   NAVIGATION & SCROLL
   ==================================================== */
function initNavigation() {
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) navbar.style.padding = '0.5rem 0';
        else navbar.style.padding = '1rem 0';
    });

    if(hamburger) {
        hamburger.addEventListener('click', () => {
            // Simple Mobile Menu Toggle
            if(navLinks.style.display === 'flex') {
                navLinks.style.display = 'none';
            } else {
                navLinks.style.display = 'flex';
                navLinks.style.flexDirection = 'column';
                navLinks.style.position = 'absolute';
                navLinks.style.top = '100%';
                navLinks.style.left = '0';
                navLinks.style.width = '100%';
                navLinks.style.background = '#0a0a0a';
                navLinks.style.padding = '2rem';
            }
        });
    }

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            if(navLinks) navLinks.style.display = '';
            const target = document.querySelector(this.getAttribute('href'));
            if(target) target.scrollIntoView({ behavior: 'smooth' });
        });
    });
}

function initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Skill Bar Animation
                if(entry.target.classList.contains('skill-category')) {
                    entry.target.querySelectorAll('.skill-item').forEach(bar => {
                        const width = bar.getAttribute('data-level');
                        bar.querySelector('.s-fill').style.width = width;
                    });
                }
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.fade-in-up, .fade-in-left, .fade-in-right, .skill-category, .scroll-reveal').forEach(el => {
        observer.observe(el);
    });
}


/* ====================================================
   FORM SUBMISSION SIMULATION
   ==================================================== */
const contactForm = document.getElementById('contactForm');
if(contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const btn = this.querySelector('button');
        const originalText = btn.innerText;
        btn.innerText = 'Sending...';
        setTimeout(() => {
            btn.innerText = 'Message Sent! 🚀';
            btn.style.background = '#10b981';
            this.reset();
            setTimeout(() => { 
                btn.innerText = originalText; 
                btn.style.background = ''; 
            }, 3000);
        }, 1500);
    });
}