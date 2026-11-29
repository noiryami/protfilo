import portfolioData from "../Data/portfolioDataType";

import styles from "./styles.module.css";

const {
  containerProjects,
  protfolioItem,
  protfolioItemImage,
  protfolioItemBtns,
} = styles;

const Projects = () => {
  return (
    <section id="projects">
      <div className="topSection">
        <h5>My Recent Work</h5>
        <h2>Projects</h2>
      </div>

      <div className="container">
        <div className={containerProjects}>
          {portfolioData.map((el) => (
            <article key={el.id} className={protfolioItem}>
              <div className={protfolioItemImage}>
                <img src={el.image} alt={el.title} loading="lazy" />
              </div>
              <h3>{el.title}</h3>
              <div className={protfolioItemBtns}>
                {el.github && (
                  <a
                    href={el.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn"
                  >
                    GitHub
                  </a>
                )}
                <a
                  href={el.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  Live Demo
                </a>
                {el.liveSite && (
                  <a
                    href={el.liveSite}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                  >
                    Live Site
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
