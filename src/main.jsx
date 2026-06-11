import React, { Suspense, useRef } from "react";
import { createRoot } from "react-dom/client";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, OrbitControls, Text } from "@react-three/drei";
import {
  Award,
  BookOpen,
  Code2,
  Database,
  ExternalLink,
  Globe,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
  Rocket,
  Server,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import "./styles.css";

const Github = ({ size = 20, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 16 16"
    fill="currentColor"
    {...props}
  >
    <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z" />
  </svg>
);

const Linkedin = ({ size = 20, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    fill="currentColor"
    viewBox="0 0 16 16"
    {...props}
  >
    <path d="M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854zm4.943 12.248V6.169H2.542v7.225zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248S2.4 3.226 2.4 3.934c0 .694.521 1.248 1.327 1.248zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016l.016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225z" />
  </svg>
);

const profile = {
  name: "Ashish Kumar",
  role: "MERN Stack Developer",
  location: "Sasaram, Bihar",
  email: "kumarashish915563@gmail.com",
  phone: "+91 9155696363",
  github: "https://github.com/AshishKr-04",
  linkedin: "https://www.linkedin.com/in/ashish-kumar5819/",
  objective:
    "Computer Science undergraduate with a strong foundation in data structures and MERN stack development, experienced in building scalable web applications and RESTful APIs, seeking an entry-level software engineering role.",
};

const skillGroups = [
  {
    title: "Core Subjects",
    icon: BookOpen,
    items: ["Data Structures", "Database Management Systems (DBMS)", "Operating Systems (OS)"],
  },
  { title: "Languages", icon: Code2, items: ["C++", "JavaScript", "Java"] },
  { title: "Frameworks", icon: Server, items: ["React.js", "Node.js", "Express.js"] },
  { title: "Databases", icon: Database, items: ["MongoDB", "MySQL"] },
  { title: "Tools", icon: Wrench, items: ["Git", "GitHub", "Postman"] },
];

const projects = [
  {
    name: "EduMind",
    type: "EdTech Platform",
    stack: "MERN Stack",
    liveUrl: "https://ed-tech-platform-livid.vercel.app/",
    githubUrl: "https://github.com/AshishKr-04/EdTech-Platform",
    points: [
      "Built a MERN-based EdTech platform for course browsing and enrollment.",
      "Implemented JWT authentication with role-based access control.",
      "Designed REST APIs for course, user, and enrollment management.",
      "Developed responsive UI and optimized user experience.",
    ],
  },
  {
    name: "Blog API",
    type: "REST Backend",
    stack: "Node.js, Express.js",
    liveUrl: "https://blogspace-api-n4wf.onrender.com",
    githubUrl: "https://github.com/AshishKr-04/Blog_Api",
    points: [
      "Developed RESTful APIs with CRUD operations for posts and users.",
      "Implemented JWT-based authentication and secure API access.",
      "Designed MongoDB schemas for efficient data handling.",
      "Tested APIs using Postman to ensure reliability.",
    ],
  },
  {
    name: "Algorithm Studio",
    type: "Data Structure Visualizer",
    stack: "React.js",
    liveUrl: "https://algorithimstudio.vercel.app/",
    githubUrl: "https://github.com/AshishKr-04/data-structure-visualizer",
    points: [
      "Built a React-based tool to visualize algorithms in real time.",
      "Implemented sorting, searching, and graph algorithms with animations.",
      "Enabled user interaction via custom inputs and controls.",
      "Improved learning experience through step-by-step visualization.",
    ],
  },
];

const education = [
  {
    school: "Chandigarh University, Mohali",
    degree: "B.E. Computer Science Engineering",
    period: "Aug 2022 - Jun 2026",
    score: "CGPA: 7.06",
  },
  {
    school: "Scottish Central School, Bihar",
    degree: "Intermediate, Science",
    period: "2019 - 2021",
    score: "72%",
  },
];

const certifications = [
  {
    title: "Full-Stack Web Development Bootcamp",
    issuer: "Udemy",
    date: "2026",
    credentialUrl: "https://www.udemy.com/certificate/UC-583cea81-085f-4b7a-bfa1-1fe7d4517e56/",
  },
  {
    title: "SQL (Intermediate)",
    issuer: "HackerRank",
    date: "2026",
    credentialUrl: "https://www.hackerrank.com/certificates/08ee172c342e",
  },
  {
    title: "Computer Vision Specialization",
    issuer: "Coursera",
    date: "2026",
    credentialUrl: "https://www.coursera.org/account/accomplishments/specialization/WU3IG0QPNNYC",
  },
];

function DeveloperCore() {
  const core = useRef();
  const ring = useRef();

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    core.current.rotation.y = t * 0.35;
    core.current.rotation.x = Math.sin(t * 0.5) * 0.12;
    ring.current.rotation.z = t * 0.18;
  });

  return (
    <group>
      <Float speed={1.1} floatIntensity={0.35} rotationIntensity={0.2}>
        <group ref={core}>
          <mesh>
            <dodecahedronGeometry args={[1.25, 1]} />
            <meshStandardMaterial color="#14b8a6" roughness={0.18} metalness={0.64} />
          </mesh>
          <mesh scale={1.08}>
            <dodecahedronGeometry args={[1.25, 1]} />
            <meshBasicMaterial color="#f8fafc" wireframe transparent opacity={0.18} />
          </mesh>
        </group>
      </Float>
      <group ref={ring}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.95, 0.018, 16, 112]} />
          <meshStandardMaterial color="#f59e0b" emissive="#f59e0b" emissiveIntensity={0.35} />
        </mesh>
      </group>
      {["React", "Node", "APIs", "DSA"].map((label, index) => {
        const angle = (index / 4) * Math.PI * 2;
        return (
          <group key={label} position={[Math.cos(angle) * 2.65, Math.sin(index) * 0.35, Math.sin(angle) * 2.65]}>
            <mesh>
              <icosahedronGeometry args={[0.22, 1]} />
              <meshStandardMaterial color={index % 2 ? "#f59e0b" : "#f472b6"} roughness={0.26} metalness={0.45} />
            </mesh>
            <Text position={[0, -0.42, 0]} fontSize={0.14} color="#f8fafc" anchorX="center">
              {label}
            </Text>
          </group>
        );
      })}
    </group>
  );
}

function ProfessionalScene() {
  return (
    <Canvas camera={{ position: [0, 1.3, 6.4], fov: 46 }} dpr={[1, 1.6]}>
      <color attach="background" args={["#081113"]} />
      <ambientLight intensity={0.75} />
      <directionalLight position={[4, 5, 5]} intensity={1.3} />
      <pointLight position={[-3, 1, 2]} color="#14b8a6" intensity={5} />
      <Suspense fallback={null}>
        <DeveloperCore />
      </Suspense>
      <OrbitControls enablePan={false} enableZoom={false} autoRotate autoRotateSpeed={0.45} />
    </Canvas>
  );
}

function SectionTitle({ icon: Icon, label, title }) {
  return (
    <div className="section-title">
      <span>
        <Icon size={18} />
        {label}
      </span>
      <h2>{title}</h2>
    </div>
  );
}

function App() {
  return (
    <main>
      <nav className="top-nav" aria-label="Primary navigation">
        <a href="#home" className="nav-brand">{profile.name}</a>
        <div className="nav-links">
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#education">Education</a>
          <a href="#contact">Contact</a>
        </div>
        <div className="nav-socials">
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="nav-social-icon" aria-label="GitHub">
            <Github size={20} />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="nav-social-icon" aria-label="LinkedIn">
            <Linkedin size={20} />
          </a>
        </div>
      </nav>

      <section className="hero" id="home">
        <div className="hero-copy">
          <p className="eyebrow">Entry-Level Software Engineering Candidate</p>
          <h1>{profile.name}</h1>
          <h2>{profile.role}</h2>
          <p>{profile.objective}</p>
          <div className="hero-actions">
            <a className="primary-btn" href={`mailto:${profile.email}`}>
              <Mail size={18} />
              Contact Me
            </a>
            <a className="ghost-btn" href="#projects">
              <Rocket size={18} />
              View Projects
            </a>
            <div className="hero-social-links">
              <a href={profile.github} target="_blank" rel="noopener noreferrer" className="social-icon-btn" aria-label="GitHub">
                <Github size={20} />
              </a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="social-icon-btn" aria-label="LinkedIn">
                <Linkedin size={20} />
              </a>
            </div>
          </div>
          <div className="quick-stats">
            <span>
              <strong>150+</strong>
              DSA Problem
            </span>
            <span>
              <strong>MERN</strong>
              Full-Stack Focus
            </span>
            <span>
              <strong>2026</strong>
              CSE Graduate
            </span>
          </div>
        </div>
        <div className="scene-panel" aria-label="Subtle 3D developer skill model">
          <ProfessionalScene />
        </div>
      </section>

      <section className="content-band" id="skills">
        <SectionTitle icon={Code2} label="Technical Strengths" title="Technical Skills" />
        <div className="skill-grid">
          {skillGroups.map(({ title, icon: Icon, items }) => (
            <article key={title} className="skill-card">
              <div className="card-heading">
                <Icon size={21} />
                <h3>{title}</h3>
              </div>
              <div className="chips">
                {items.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="content-band muted" id="projects">
        <SectionTitle icon={Rocket} label="Project Work" title="Projects" />
        <div className="project-grid">
          {projects.map((project) => (
            <article key={project.name} className="project-card">
              <div className="window-header">
                <div className="window-dots">
                  <span className="dot dot-red"></span>
                  <span className="dot dot-yellow"></span>
                  <span className="dot dot-green"></span>
                </div>
                <span className="window-title">{project.name.toLowerCase()}.js</span>
              </div>
              <div className="project-card-body">
                <div className="project-top">
                  <div>
                    <h3>{project.name}</h3>
                    <p className="project-type">{project.type}</p>
                  </div>
                  <span className="project-stack">{project.stack}</span>
                </div>
                <ul className="project-points">
                  {project.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <div className="project-actions">
                  <a href={project.liveUrl} className="project-btn live-btn" target="_blank" rel="noopener noreferrer">
                    <Globe size={15} /> Live Demo <ExternalLink size={12} />
                  </a>
                  <a href={project.githubUrl} className="project-btn repo-btn" target="_blank" rel="noopener noreferrer">
                    <Github size={15} /> View Code <ExternalLink size={12} />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="two-column" id="education">
        <div>
          <SectionTitle icon={GraduationCap} label="Education" title="Academic Background" />
          <div className="timeline">
            {education.map((item) => (
              <article key={item.school}>
                <span>{item.period}</span>
                <h3>{item.school}</h3>
                <p>{item.degree}</p>
                <strong>{item.score}</strong>
              </article>
            ))}
          </div>
        </div>
        <aside className="highlight-panel">
          <SectionTitle icon={Award} label="Achievement" title="DSA Practice" />
          <p>
            Solved 150+ data structures and algorithms problems on LeetCode with regular practice
            focused on optimization and problem-solving speed.
          </p>
          <div className="badge-row">
            <span>Data Structures</span>
            <span>Algorithms</span>
            <span>Optimization</span>
          </div>
        </aside>
      </section>

      <section className="two-column muted" id="contact">
        <div>
          <SectionTitle icon={BookOpen} label="Certifications" title="Continuous Learning" />
          <div className="cert-grid">
            {certifications.map((cert) => (
              <article key={cert.title} className="cert-card">
                <div className="cert-info">
                  <div className="cert-badge">
                    <Award size={18} />
                  </div>
                  <div>
                    <h4>{cert.title}</h4>
                    <p className="cert-issuer">{cert.issuer} • {cert.date}</p>
                  </div>
                </div>
                <a href={cert.credentialUrl} className="cert-verify-link" target="_blank" rel="noopener noreferrer">
                  Verify <ExternalLink size={12} />
                </a>
              </article>
            ))}
          </div>
        </div>
        <aside className="contact-panel">
          <SectionTitle icon={ShieldCheck} label="Contact" title="Available For SWE Roles" />
          <a href={`mailto:${profile.email}`}>
            <Mail size={18} />
            {profile.email}
          </a>
          <a href={`tel:${profile.phone.replace(/\s/g, "")}`}>
            <Phone size={18} />
            {profile.phone}
          </a>
          <span>
            <MapPin size={18} />
            {profile.location}
          </span>
        </aside>
      </section>

      <footer className="portfolio-footer">
        <div className="footer-content">
          <p className="footer-copyright">
            &copy; {new Date().getFullYear()} {profile.name}. All rights reserved.
          </p>
          <p className="footer-credit">
            Created with ⚡ by <span className="highlight">{profile.name}</span>
          </p>
          <div className="footer-links">
            <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <Github size={18} />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <Linkedin size={18} />
            </a>
            <a href={`mailto:${profile.email}`} aria-label="Email">
              <Mail size={18} />
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
