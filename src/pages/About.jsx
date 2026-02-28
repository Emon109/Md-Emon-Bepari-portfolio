import React from "react";
import "../styles/about1.css";

const About = () => {
  const skills = [
    { name: "HTML", level: "90%" },
    { name: "CSS", level: "90%" },
    { name: "JavaScript", level: "70%" },
    { name: "React JS", level: "65%" },
    { name: "Bootstrap", level: "85%" },
  ];

  return (
    <div className="about-page">
      <header>
        <h1>About Me</h1>
        <p>My Personal Information</p>
      </header>

      <section className="about-container">
    <div className="personal-info">
      <ul>
        <li><strong>First Name:</strong> Emon</li>
        <li><strong>Last Name:</strong> Bepari</li>
        <li><strong>Age:</strong> 20</li>
        <li><strong>Nationality:</strong> Bangladeshi</li>
      </ul>
    </div>
    <div className="education"> 
      <ul>
        <li><strong>Language:</strong> Bangla, English</li>
        <li><strong>Email:</strong> enemon109@gmail.com</li>
        <li><strong>Phone:</strong> 01316142150</li>
        <li><strong>Location:</strong> Sreepur, Gazipur, Bangladesh</li>
      </ul>
    </div>
  </section>
  <hr />

      <h4>Experience &amp; Education</h4>
      <div className="timeline">
    <div className="timeline-item">
      <div className="icon"><i>🎓</i></div>
      <span className="year">SEPTEMBER,2025 - NOVEMBER, 2025</span>
      <h3>INTERN <span>— CREATIVE IT</span></h3>
    </div>
    
    <div className="timeline-item">
      <div className="icon"><i>🎓</i></div>
      <span className="year">Running</span>
      <h3>DIPLOMA IN CSE <span>— KISHOREGANJ POLYTECHNIC INSTITUTE</span></h3>
      <p>CGPA :Running</p>
    </div>
    
    <div className="timeline-item">
      <div className="icon"><i>🎓</i></div>
      <span className="year">2021</span>
      <h3>S.S.C <span>— LATIFPUR HIGH SCHOOL</span></h3>
      <p>GPA : 4.50</p>
    </div>
  </div>
  <hr />

      <h2>Soft Skills</h2>
      <div className="container">
        {skills.map((skill, index) => (
          <div className="skill-box" key={index}>
            <div className="skill-title">{skill.name}</div>
            <div className="bar">
              <div className="bar-fill" style={{ width: skill.level }}></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default About;
