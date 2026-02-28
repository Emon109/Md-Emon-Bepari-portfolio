import React from 'react';
import '../styles/portfolio.css';
import p1 from '../assets/P_1.png';
import p2 from '../assets/P_2.png';
import p3 from '../assets/P_3.png';

const Portfolio = () => {
  const projects = [
    {
      id: 1,
      img: p1,
      link: "https://github.com/Emon109/Project-nasscorp-react-app",
      lang: "HTML, CSS, JavaScript, React",
    },
    {
      id: 2,
      img: p2,
      link: "https://github.com/Emon109/to-do-list-react-app",
      lang: "HTML, CSS, JavaScript, React",
    },
    {
      id: 3,
      img: p3,
      link: "https://github.com/Emon109",
      lang: "HTML, CSS, Bootstrap, JavaScript",
    },
  ];

  return (
    <div className="portfolio-page">
      <header>
        <h1>
          MY <span>PORTFOLIO</span>
        </h1>
      </header>

      <div className="all_project">
        {projects.map((project) => (
          <div className="project_card" key={project.id}>
           
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
            >
              <img src={project.img} alt={`project-${project.id}`} />
            </a>

            <p>
              <span>Languages:</span> <span className="lang">{project.lang}</span>
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Portfolio;