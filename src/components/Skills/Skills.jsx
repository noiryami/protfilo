import SkillsData from "../Data/SkillsDataType";

import styles from "./styles.module.css";

const { containerSkills, cardSkill, icon, content } = styles;

const Skills = () => {
  return (
    <section id="skills">
      <div className="topSection">
        <h5>What Skills I Have</h5>
        <h2>My Skills</h2>
      </div>

      <div className="container">
        <div className={containerSkills}>
          {SkillsData.map((el) => {
            const Icon = el.icon;
            return (
              <article className={cardSkill} key={el.id}>
                <div className={icon}>
                  <Icon color={el.color} aria-hidden="true" />
                </div>
                <div className={content}>
                  <h4>{el.title}</h4>
                  <p className="text-light">{el.disc}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;
