import profileImage from "../../assets/PIC1.png";
import CV from "../../assets/Muhammad_Kamel.pdf";
import HomeSocials from "./HomeSocials";

import styles from "./styles.module.css";

const {
  home,
  home_container,
  intro,
  greeting,
  name,
  role,
  summary,
  btns,
  tech,
  me,
} = styles;

const stack = ["React", "Next.js", "TypeScript", "Tailwind CSS"];

const Home = () => {
  return (
    <header className={home}>
      <div className={`container ${home_container}`}>
        <div className={intro}>
          <p className={greeting}>Hello, I'm</p>
          <h1 className={name}>Muhammad Kamel</h1>
          <h2 className={role}>Front-End Developer</h2>
          <p className={summary}>
            I build fast, responsive websites that look good and are easy to
            use.
          </p>

          <div className={btns}>
            <a href="#contact" className="btn btn-primary">
              Let's Talk
            </a>
            <a href={CV} className="btn" download>
              Download CV
            </a>
          </div>

          <ul className={tech} aria-label="Main technologies">
            {stack.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <HomeSocials />
        </div>

        <div className={me}>
          <img src={profileImage} alt="Muhammad Kamel" />
        </div>
      </div>
    </header>
  );
};

export default Home;
