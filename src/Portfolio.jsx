import { useEffect } from "react";
import "./portfolio.css";

export default function Portfolio() {
  useEffect(() => {
    const cursor = document.getElementById('cursor');
    const ring = document.getElementById('cursor-ring');

    let mx = 0, my = 0, rx = 0, ry = 0;

    document.addEventListener('mousemove', e => {
      mx = e.clientX;
      my = e.clientY;
      cursor.style.left = mx + 'px';
      cursor.style.top = my + 'px';
    });

    function animRing() {
      rx += (mx - rx) * 0.12;
      ry += (my - ry) * 0.12;
      ring.style.left = rx + 'px';
      ring.style.top = ry + 'px';
      requestAnimationFrame(animRing);
    }
    animRing();

    document.querySelectorAll('a, button, .project-card, .skill-card').forEach(el => {
      el.addEventListener('mouseenter', () => {
        ring.style.width = '56px';
        ring.style.height = '56px';
      });
      el.addEventListener('mouseleave', () => {
        ring.style.width = '36px';
        ring.style.height = '36px';
      });
    });

    // typing
    const roles = ['Python Developer','Backend Engineer','FastAPI Specialist','Problem Solver','DSA Enthusiast'];
    let ri=0,ci=0,deleting=false;
    const typedEl=document.getElementById('typed');

    function typeIt(){
      const word=roles[ri];
      if(!deleting){
        typedEl.textContent=word.slice(0,++ci);
        if(ci===word.length){ deleting=true; setTimeout(typeIt,1600); return;}
      } else {
        typedEl.textContent=word.slice(0,--ci);
        if(ci===0){ deleting=false; ri=(ri+1)%roles.length;}
      }
      setTimeout(typeIt,deleting?55:90);
    }
    typeIt();

    const obs=new IntersectionObserver(entries=>{
      entries.forEach(e=>{
        if(e.isIntersecting) e.target.classList.add('visible');
      });
    },{threshold:0.15});

    document.querySelectorAll('.reveal, .timeline-item').forEach(el=>obs.observe(el));

    window.addEventListener('scroll',()=>{
      document.getElementById('navbar').style.padding =
        window.scrollY > 50 ? '0.8rem 4rem' : '1.2rem 4rem';
    });

  }, []);

  return (
    <>
      <div id="cursor"></div>
      <div id="cursor-ring"></div>

      {/* NAV */}
      <nav id="navbar">
        <div className="nav-logo">NM<span>.dev</span></div>
        <ul className="nav-links">
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#experience">Experience</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
        <a href="mailto:nirudumachagiri0@gmail.com" className="btn btn-primary" style={{padding:"0.5rem 1.2rem",fontSize:"0.75rem"}}>Hire Me</a>
      </nav>

      {/* HERO */}
      <section id="hero">
        <div className="hero-orb orb1"></div>
        <div className="hero-orb orb2"></div>
        <div className="hero-orb orb3"></div>

        <div className="hero-content">
          <div className="hero-tag">Available for opportunities</div>
          <h1 className="hero-name">
            <span className="highlight">Nirudu</span><br/>Machagiri
          </h1>
          <p className="hero-role">
            <span className="typed-role" id="typed"></span><span className="blink">_</span>
          </p>
          <p className="hero-desc">
            Junior Python Developer Intern at TalentVivid Pvt. Ltd. — building scalable backends, shipping clean APIs, and solving hard problems with code. Currently seeking full-time opportunities in software development.
          </p>
          <div className="hero-btns">
            <a href="#projects" className="btn btn-primary">View Projects →</a>
            <a href="#contact" className="btn btn-outline">Get in Touch</a>
          </div>
        </div>

        <div className="hero-stats">
          <div className="stat">
            <div className="stat-num">3+</div>
            <div className="stat-label">Projects Built</div>
          </div>
          <div className="stat">
            <div className="stat-num">15+</div>
            <div className="stat-label">Technologies</div>
          </div>
          <div className="stat">
            <div className="stat-num">1</div>
            <div className="stat-label">Internship</div>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills">
        <div className="section-label">02 Skills</div>
        <h2 className="section-title">Tech <span className="dim">Stack</span></h2>

        <div className="skills-grid">
          <div className="skill-card reveal">
            <div className="skill-cat">Languages</div>
            <div className="skill-tags">
              <span className="tag">Python</span>
              <span className="tag">JavaScript</span>
              <span className="tag">HTML</span>
              <span className="tag">CSS</span>
            </div>
          </div>

          <div className="skill-card reveal">
            <div className="skill-cat">Frameworks & Libraries</div>
            <div className="skill-tags">
              <span className="tag">FastAPI</span>
              <span className="tag">Django</span>
              <span className="tag">React.js</span>
              <span className="tag">Vite.js</span>
              <span className="tag">OOPs</span>
            </div>
          </div>

          <div className="skill-card reveal">
            <div className="skill-cat">Cloud & DevOps</div>
            <div className="skill-tags">
              <span className="tag">AWS</span>
              <span className="tag">Docker</span>
              <span className="tag">Kubernetes</span>
              <span className="tag">CI/CD Pipelines</span>
            </div>
          </div>

          <div className="skill-card reveal">
            <div className="skill-cat">Tools & Practices</div>
            <div className="skill-tags">
              <span className="tag">Git & GitHub</span>
              <span className="tag">Postman</span>
              <span className="tag">Agile</span>
              <span className="tag">Scrum</span>
              <span className="tag">DSA</span>
            </div>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects">
        <div className="section-label">03 Projects</div>
        <h2 className="section-title">Things I've <span className="dim">Built</span></h2>

        <div className="projects-grid">
          <div className="project-card reveal">
            <div className="project-num">// 01</div>
            <div className="project-icon" style={{background:"rgba(0,245,160,0.1)"}}>🛒</div>
            <div className="project-name">Custom Shop Ordering Platform</div>
            <div className="project-desc">A Zepto-inspired delivery platform that goes beyond the original — lets users order from customized local shops, enabling hyperlocal commerce with tailored storefronts and real-time ordering.</div>
          </div>

          <div className="project-card reveal">
            <div className="project-num">// 02</div>
            <div className="project-icon" style={{background:"rgba(0,200,255,0.1)"}}>🛡️</div>
            <div className="project-name">Intrusion Detection System</div>
            <div className="project-desc">Real-time network security tool using live packet analysis to detect and flag suspicious traffic patterns.</div>
          </div>

          <div className="project-card reveal">
            <div className="project-num">// 03</div>
            <div className="project-icon" style={{background:"rgba(123,97,255,0.12)"}}>🥦</div>
            <div className="project-name">NutriAI</div>
            <div className="project-desc">AI-powered nutrition assistant that analyzes food intake and gives recommendations.</div>
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience">
        <div className="section-label">04 Experience</div>
        <h2 className="section-title">Work <span className="dim">History</span></h2>

        <div className="timeline">
          <div className="timeline-item">
            <div className="timeline-dot"></div>
            <div className="exp-date">2025 — PRESENT</div>
            <div className="exp-role">Junior Python Developer Intern</div>
            <div className="exp-company">TalentVivid Pvt. Ltd.</div>
            <div className="exp-desc">
              Working on backend systems using Python and FastAPI.
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact">
        <div className="contact-inner reveal">
          <div className="section-label">05 Contact</div>
          <h2 className="contact-big">Let's <span className="glow-text">Work</span><br/>Together</h2>

          <div className="contact-links">
            <a href="mailto:nirudumachagiri0@gmail.com" className="contact-link">
              nirudumachagiri0@gmail.com
            </a>
          </div>
        </div>
      </section>

      <footer>
        <div>// nirudu machagiri — 2025</div>
        <div>built with passion & python 🐍</div>
      </footer>
    </>
  );
}