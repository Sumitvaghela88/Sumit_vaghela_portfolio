import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, ExternalLink, Code2, Monitor, ArrowRight, Server, Database, Smartphone, Phone, MapPin, Briefcase, GraduationCap, Download } from 'lucide-react';

const App = () => {
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const animateCursor = (e) => {
      setCursorPos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', animateCursor);
    return () => window.removeEventListener('mousemove', animateCursor);
  }, []);

  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const stagger = {
    visible: { transition: { staggerChildren: 0.1 } }
  };

  return (
    <>
      <div className="glow-bg" />
      <div className="glow-bg right" />

      {/* Custom Cursor Aura */}
      <motion.div
        animate={{ x: cursorPos.x - 200, y: cursorPos.y - 200 }}
        transition={{ type: 'tween', ease: 'backOut', duration: 0.2 }}
        style={{
          position: 'fixed',
          top: 0, left: 0,
          width: 400, height: 400,
          background: 'radial-gradient(circle, rgba(187, 134, 252, 0.05) 0%, transparent 80%)',
          borderRadius: '50%',
          pointerEvents: 'none',
          zIndex: 999
        }}
      />

      {/* Navigation */}
      <nav style={{ padding: '2rem 5%', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 700, letterSpacing: '2px' }}>SUMIT<span style={{ color: 'var(--accent)' }}>.</span></h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          style={{ display: 'flex', gap: '2rem' }}
        >
          <a href="#about" style={{ fontWeight: 500, fontSize: '0.9rem' }}>About</a>
          <a href="#expertise" style={{ fontWeight: 500, fontSize: '0.9rem' }}>Expertise</a>
          <a href="#projects" style={{ fontWeight: 500, fontSize: '0.9rem' }}>Projects</a>
          <a href="#experience" style={{ fontWeight: 500, fontSize: '0.9rem' }}>Experience</a>
          <a href="#contact" style={{ fontWeight: 500, fontSize: '0.9rem' }}>Contact</a>
        </motion.div>
      </nav>

      <main className="container" style={{ marginTop: '2rem', paddingBottom: '5rem' }}>
        {/* Hero Section */}
        <motion.section
          id="about"
          initial="hidden"
          animate="visible"
          variants={fadeIn}
          style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '4rem' }}
        >
          <div style={{ flex: '1 1 min(100%, 600px)', zIndex: 1 }}>
            <motion.div variants={fadeIn} style={{ marginBottom: '1.5rem', display: 'inline-block' }}>
              <span style={{
                padding: '0.6rem 1.2rem',
                borderRadius: '30px',
                background: 'var(--glass-bg)',
                border: '1px solid var(--glass-border)',
                fontSize: '0.85rem',
                color: 'var(--accent)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                boxShadow: '0 4px 20px rgba(0,0,0,0.2)'
              }}>
                <span style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--accent)', display: 'inline-block', boxShadow: '0 0 10px var(--accent)' }}></span>
                Hi, I'm Sumit Vaghela
              </span>
            </motion.div>

            <motion.h1
              variants={fadeIn}
              style={{ fontSize: 'clamp(2.5rem, 6vw, 5.5rem)', lineHeight: 1.1, fontWeight: 700, marginBottom: '2rem' }}
            >
              I Build, Break & Scale <span style={{ color: 'var(--text-muted)' }}>Web Applications</span>
            </motion.h1>

            <motion.p
              variants={fadeIn}
              style={{ fontSize: '1.15rem', color: 'var(--text-muted)', marginBottom: '3rem', maxWidth: '600px', lineHeight: 1.6 }}
            >
              I am a Full Stack Developer passionate about building scalable and user-friendly web applications. I specialize in both front-end and back-end development, focusing on clean, efficient code and modern development practices (MERN Stack, REST APIs).
            </motion.p>

            <motion.div variants={fadeIn} style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
              <a href="#experience" className="btn">View Experience <ArrowRight size={18} /></a>
              <a href="#contact" className="btn btn-outline" style={{ background: 'var(--glass-bg)' }}>Get in touch</a>
              <a href="./public/my-cv.pdf" download="Sumit_Vaghela_Resume.pdf" className="btn btn-outline" style={{ background: 'transparent', borderColor: 'var(--accent)', color: 'var(--accent)' }}>
                Download CV <Download size={18} />
              </a>
            </motion.div>

            <motion.div
              variants={stagger}
              style={{ display: 'flex', gap: '2rem', marginTop: '4rem', flexWrap: 'wrap' }}
            >
              {[
                { Icon: Mail, text: 'vaghelasumit09@gmail.com', href: "mailto:vaghelasumit09@gmail.com" },
                { Icon: Phone, text: '+91 8849940362', href: "tel:+918849940362" },
                { Icon: Linkedin, text: 'LinkedIn', href: "https://www.linkedin.com/in/sumit-vaghela-25ba891b2" },
                { Icon: Github, text: 'GitHub', href: "https://github.com/Sumitvaghela88" },
                { Icon: MapPin, text: 'Rajkot, Gujarat', href: "#" }
              ].map((contact, i) => (
                <motion.a
                  key={i}
                  href={contact.href}
                  target={(contact.Icon === Linkedin || contact.Icon === Github) ? '_blank' : '_self'}
                  rel="noopener noreferrer"
                  variants={fadeIn}
                  whileHover={{ y: -3, color: 'var(--accent)' }}
                  style={{ color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.5rem', transition: 'all 0.2s ease', fontSize: '0.95rem' }}
                >
                  <contact.Icon size={20} />
                  {contact.text}
                </motion.a>
              ))}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            style={{ flex: '1 1 300px', display: 'flex', justifyContent: 'center', position: 'relative' }}
          >
            <div style={{
              width: 'min(100%, 400px)',
              aspectRatio: '1',
              borderRadius: '50%',
              padding: '10px',
              background: 'linear-gradient(135deg, var(--glass-bg), rgba(187,134,252,0.1))',
              border: '1px solid var(--glass-border)',
              position: 'relative',
              boxShadow: '0 20px 40px rgba(0,0,0,0.3)'
            }}>
              <img
                src="/IMG_2018.PNG"
                alt="Sumit Vaghela"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  borderRadius: '50%',
                  filter: 'grayscale(20%) contrast(1.1)'
                }}
              />
              {/* Decorative elements around image */}
              <div style={{ position: 'absolute', top: -15, right: -15, width: 60, height: 60, background: 'var(--accent)', borderRadius: '50%', filter: 'blur(30px)', opacity: 0.5, zIndex: -1 }}></div>
              <div style={{ position: 'absolute', bottom: -20, left: -20, width: 80, height: 80, background: 'rgba(3, 218, 198, 0.4)', borderRadius: '50%', filter: 'blur(40px)', opacity: 0.5, zIndex: -1 }}></div>
            </div>
          </motion.div>
        </motion.section>

        {/* Skills/Expertise Section */}
        <section id="expertise" style={{ marginTop: '4rem' }}>
          <motion.h2
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="section-title"
          >
            My Expertise
          </motion.h2>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: '2rem' }}>
            {[
              { title: "Frontend Development", desc: "React.js, JavaScript (ES6+), HTML. Emphasizing responsive web design and modern UI/UX.", icon: <Monitor size={32} /> },
              { title: "Backend Architecture", desc: "Node.js, Express.js. Developing REST APIs and building scalable server-side solutions.", icon: <Server size={32} /> },
              { title: "Database & Tools", desc: "MongoDB and Git/GitHub for version control and clean code practices.", icon: <Database size={32} /> }
            ].map((skill, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="glass-card"
              >
                <div style={{ background: 'rgba(187, 134, 252, 0.1)', width: '60px', height: '60px', borderRadius: '15px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent)', marginBottom: '1.5rem' }}>
                  {skill.icon}
                </div>
                <h3 style={{ fontSize: '1.3rem', marginBottom: '1rem' }}>{skill.title}</h3>
                <p style={{ color: 'var(--text-muted)', lineHeight: 1.6 }}>{skill.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Featured Work / Projects Section */}
        <section id="projects" style={{ marginTop: '6rem' }}>
          <motion.h2
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="section-title"
          >
            Featured Projects
          </motion.h2>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))', gap: '2rem' }}>
            {[
              {
                title: "Real-time Chat Application",
                desc: "A full-scale real-time communication platform with user authentication, private messaging, and group chats built to handle concurrent users efficiently.",
                tags: ["React", "Node.js", "Socket.io", "MongoDB"],
                icon: <Smartphone size={40} strokeWidth={1} style={{ marginBottom: '1.5rem', color: 'var(--accent)' }} />
              },
              {
                title: "E-Commerce CMS Dashboard",
                desc: "A comprehensive admin dashboard for managing products, tracking orders, and visualizing sales data with interactive charts and dynamic tables.",
                tags: ["React", "Express.js", "MongoDB", "Redux"],
                icon: <Monitor size={40} strokeWidth={1} style={{ marginBottom: '1.5rem', color: '#03dac6' }} />
              },
              {
                title: "RESTful API Microservices",
                desc: "Scalable backend architecture featuring secure JWT authentication, rate limiting, and optimized database queries for a high-traffic mobile app.",
                tags: ["Node.js", "Express", "PostgreSQL", "Docker"],
                icon: <Server size={40} strokeWidth={1} style={{ marginBottom: '1.5rem', color: '#ffac33' }} />
              }
            ].map((project, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="glass-card"
                style={{ position: 'relative', overflow: 'hidden' }}
              >
                {project.icon}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>{project.title}</h3>
                  <motion.a href="#" whileHover={{ scale: 1.1, rotate: 45 }} style={{ color: 'var(--text-muted)' }}>
                    <ExternalLink size={20} />
                  </motion.a>
                </div>
                <p style={{ color: 'var(--text-muted)', marginBottom: '2rem', lineHeight: 1.6 }}>
                  {project.desc}
                </p>
                <div style={{ display: 'flex', gap: '0.8rem', flexWrap: 'wrap' }}>
                  {project.tags.map(tag => (
                    <span key={tag} style={{
                      fontSize: '0.8rem',
                      padding: '0.4rem 1rem',
                      borderRadius: '20px',
                      background: 'rgba(255,255,255,0.05)',
                      color: 'var(--text-color)',
                      border: '1px solid rgba(255,255,255,0.1)'
                    }}>
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Experience Section */}
        <section id="experience" style={{ marginTop: '6rem' }}>
          <motion.h2
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="section-title"
          >
            Experience
          </motion.h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            {/* Job 1 */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass-card"
              style={{ position: 'relative', overflow: 'hidden' }}
            >
              <Briefcase size={30} style={{ marginBottom: '1.5rem', color: 'var(--accent)', opacity: 0.8 }} />
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
                <div>
                  <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Full Stack Developer</h3>
                  <p style={{ color: 'var(--text-color)', fontWeight: 500, marginBottom: '0.5rem' }}>Alphabit Infoway Pvt. Ltd. (Rajkot)</p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <span style={{ color: 'var(--accent)', fontSize: '0.9rem', padding: '0.3rem 0.8rem', background: 'rgba(187, 134, 252, 0.1)', borderRadius: '20px' }}>
                    Dec 2025 - Present
                  </span>
                </div>
              </div>
              <p style={{ color: 'var(--text-muted)', margin: '1.5rem 0', lineHeight: 1.6 }}>
                Full Stack Developer with experience in building responsive web applications using modern front-end and back-end technologies. Passionate about problem-solving, clean code, and continuous learning.
              </p>
            </motion.div>

            {/* Job 2 */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass-card"
              style={{ position: 'relative', overflow: 'hidden' }}
            >
              <Briefcase size={30} style={{ marginBottom: '1.5rem', color: 'var(--accent)', opacity: 0.8 }} />
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
                <div>
                  <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Full-stack Developer (Internship)</h3>
                  <p style={{ color: 'var(--text-color)', fontWeight: 500, marginBottom: '0.5rem' }}>Alphabit Infoway Pvt. Ltd. (Rajkot)</p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <span style={{ color: 'var(--accent)', fontSize: '0.9rem', padding: '0.3rem 0.8rem', background: 'rgba(187, 134, 252, 0.1)', borderRadius: '20px' }}>
                    Jun 2025 - Dec 2025
                  </span>
                </div>
              </div>
              <p style={{ color: 'var(--text-muted)', margin: '1.5rem 0', lineHeight: 1.6 }}>
                Gained hands-on experience in building full-stack web applications using MongoDB, Express.js, React.js, and Node.js. Developed responsive user interfaces, created RESTful APIs, and integrated databases.
              </p>
            </motion.div>

            {/* Job 3 */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass-card"
              style={{ position: 'relative', overflow: 'hidden' }}
            >
              <Briefcase size={30} style={{ marginBottom: '1.5rem', color: 'var(--text-muted)', opacity: 0.8 }} />
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
                <div>
                  <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Office Manager</h3>
                  <p style={{ color: 'var(--text-color)', fontWeight: 500, marginBottom: '0.5rem' }}>Jigar Enterprise (APMC Gondal)</p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem', padding: '0.3rem 0.8rem', background: 'rgba(255, 255, 255, 0.05)', borderRadius: '20px' }}>
                    2024 - 2025
                  </span>
                </div>
              </div>
              <p style={{ color: 'var(--text-muted)', margin: '1.5rem 0', lineHeight: 1.6 }}>
                Managed day-to-day office operations, finance handling, administrative tasks, documentation, and coordination with banks and clients.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Education Section */}
        <section id="education" style={{ marginTop: '6rem' }}>
          <motion.h2
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="section-title"
          >
            Education
          </motion.h2>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: '2rem' }}>
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="glass-card">
              <GraduationCap size={30} style={{ marginBottom: '1rem', color: 'var(--accent)' }} />
              <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>Bachelor of Computer Applications</h3>
              <p style={{ color: 'var(--text-color)' }}>Saurashtra University, Rajkot</p>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '0.5rem' }}>2025</p>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="glass-card">
              <GraduationCap size={30} style={{ marginBottom: '1rem', color: 'var(--text-muted)' }} />
              <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>High School (Commerce)</h3>
              <p style={{ color: 'var(--text-color)' }}>Gangotri School, Gondal</p>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '0.5rem' }}>2022</p>
            </motion.div>
          </div>
        </section>


        {/* Contact CTA */}
        <section id="contact">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            style={{
              marginTop: '6rem',
              textAlign: 'center',
              padding: '3rem 2rem',
              background: 'linear-gradient(135deg, var(--glass-bg), rgba(187,134,252,0.05))',
              border: '1px solid var(--glass-border)',
              borderRadius: '30px',
              boxShadow: '0 20px 40px rgba(0,0,0,0.2)'
            }}
          >
            <h2 style={{ fontSize: '3rem', fontWeight: 700, marginBottom: '1.5rem' }}>Let's Build Something Amazing</h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', marginBottom: '3rem', maxWidth: '600px', margin: '0 auto 3rem auto', lineHeight: 1.6 }}>
              Looking for a robust backend architecture or a slick React frontend? Let's connect and discuss how I can add value to your next project.
            </p>
            <a href="mailto:vaghelasumit09@gmail.com" className="btn" style={{ padding: '1rem 3rem', fontSize: '1.1rem', boxShadow: '0 0 20px rgba(187,134,252,0.4)' }}>Say Hello</a>
          </motion.div>
        </section>
      </main>

      <footer style={{ borderTop: '1px solid var(--glass-border)', padding: '2rem 5%', marginTop: '3rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '2rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
        <p>© {new Date().getFullYear()} Sumit Vaghela. Built with React & Framer Motion.</p>
        <div style={{ display: 'flex', gap: '2rem' }}>
          <a href="https://www.linkedin.com/in/sumit-vaghela-25ba891b2" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href="https://github.com/Sumitvaghela88" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href="mailto:vaghelasumit09@gmail.com">Email</a>
        </div>
      </footer>
    </>
  );
};

export default App;
