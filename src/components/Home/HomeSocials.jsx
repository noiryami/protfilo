import { FaLinkedinIn, FaGithub } from "react-icons/fa";
import { SiFreelancer } from "react-icons/si";
import styles from "./styles.module.css";

const { home_socials } = styles;

const socials = [
  {
    title: "LinkedIn",
    href: "https://www.linkedin.com/in/noiryami/",
    icon: FaLinkedinIn,
  },
  { title: "GitHub", href: "https://github.com/noiryami", icon: FaGithub },
  {
    title: "Freelancer",
    href: "https://www.freelancer.com/u/goldendragon388",
    icon: SiFreelancer,
  },
];

const HomeSocials = () => {
  return (
    <div className={home_socials}>
      {socials.map((item) => {
        const Icon = item.icon;
        return (
          <a
            key={item.title}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={item.title}
          >
            <Icon aria-hidden="true" />
          </a>
        );
      })}
    </div>
  );
};

export default HomeSocials;
