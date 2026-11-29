import profileImage from "../../assets/pic2.webp";
import { FaAward } from "react-icons/fa";
import { FiUsers } from "react-icons/fi";
import { VscFolderLibrary } from "react-icons/vsc";
import styles from "./styles.module.css";

const {
  topSection,
  aboutContainer,
  aboutMe,
  aboutMeImage,
  aboutContent,
  aboutCards,
  aboutCard,
  aboutIcon,
  headline,
  bio,
  actions,
} = styles;

const stats = [
  { id: 1, icon: FaAward, title: "Experience", value: "2+ Years" },
  { id: 2, icon: FiUsers, title: "Clients", value: "10+" },
  { id: 3, icon: VscFolderLibrary, title: "Projects", value: "10+ Completed" },
];

const AboutMe = () => {
  return (
    <section id="about">
      <div className={topSection}>
        <h5>Get to know</h5>
        <h2>About Me</h2>
      </div>

      <div className="container">
        <div className={aboutContainer}>
          <div className={aboutMe}>
            <div className={aboutMeImage}>
              <img src={profileImage} alt="Muhammad Kamel" />
            </div>
          </div>

          <div className={aboutContent}>
            <h3 className={headline}>
              Front-End Developer building fast, responsive websites
            </h3>

            <p className={bio}>
              I build modern web applications with React, Next.js, TypeScript
              and Tailwind CSS, with close attention to detail, performance and
              SEO.
            </p>
            <p className={bio}>
              I hold a Bachelor's degree in Computer Science from October 6
              University (2018–2022). My goal is simple: websites that look
              good, are easy to use and support your business.
            </p>

            <div className={aboutCards}>
              {stats.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.id} className={aboutCard}>
                    <Icon className={aboutIcon} aria-hidden="true" />
                    <h5>{item.title}</h5>
                    <small>{item.value}</small>
                  </div>
                );
              })}
            </div>

            <div className={actions}>
              <a href="#contact" className="btn btn-primary ">
                Let's Talk
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutMe;
