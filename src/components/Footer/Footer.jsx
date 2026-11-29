import {
  FaFacebookF,
  FaWhatsapp,
  FaLinkedinIn,
  FaGithub,
  FaArrowUp,
} from "react-icons/fa";
import styles from "./styles.module.css";

const {
  footer,
  footerInner,
  footerLogo,
  tagline,
  permalinks,
  footerSocials,
  footerBottom,
  toTop,
} = styles;

const links = [
  { title: "Home", href: "#" },
  { title: "About", href: "#about" },
  { title: "Skills", href: "#skills" },
  { title: "Services", href: "#services" },
  { title: "Projects", href: "#projects" },
  { title: "Contact", href: "#contact" },
];

const socials = [
  {
    title: "LinkedIn",
    href: "https://www.linkedin.com/in/noiryami/",
    icon: FaLinkedinIn,
  },
  { title: "GitHub", href: "https://github.com/noiryami", icon: FaGithub },
  {
    title: "Facebook",
    href: "https://www.facebook.com/noiryami",
    icon: FaFacebookF,
  },
  {
    title: "WhatsApp",
    href: "https://api.whatsapp.com/send?phone=201121016866",
    icon: FaWhatsapp,
  },
];

const Footer = () => {
  return (
    <footer className={footer}>
      <div className={`container ${footerInner}`}>
        <a href="#" className={footerLogo}>
          Muhammad Kamel
        </a>
        <p className={tagline}>Front-End Developer based in Giza, Egypt</p>

        <nav aria-label="Footer">
          <ul className={permalinks}>
            {links.map((link) => (
              <li key={link.title}>
                <a href={link.href}>{link.title}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className={footerSocials}>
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

        <div className={footerBottom}>
          <small>
            &copy; {new Date().getFullYear()} Muhammad Kamel. All rights
            reserved.
          </small>
          <a href="#" className={toTop}>
            Back to top <FaArrowUp aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
