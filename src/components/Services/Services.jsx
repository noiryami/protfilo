import { MdDesignServices } from "react-icons/md";
import { IoIosRocket } from "react-icons/io";
import { FaCode, FaCheck, FaSearch } from "react-icons/fa";
import styles from "./styles.module.css";

const { containerServices, card, icon, features, cta } = styles;

const servicesData = [
  {
    id: 1,
    icon: <MdDesignServices />,
    title: "Web Design",
    disc: "Clear, user-friendly interfaces that reflect your brand.",
    features: [
      "Responsive layouts",
      "Consistent visual style",
      "Easy navigation",
    ],
  },
  {
    id: 2,
    icon: <FaCode />,
    title: "Web Development",
    disc: "Modern websites built with maintainable, well-structured code.",
    features: [
      "React and Next.js",
      "TypeScript and Tailwind CSS",
      "Reusable components",
    ],
  },
  {
    id: 3,
    icon: <FaSearch />,
    title: "SEO Optimization",
    disc: "A solid foundation that helps search engines understand your site.",
    features: [
      "Technical SEO audits",
      "Titles and meta descriptions",
      "Semantic page structure",
    ],
  },
  {
    id: 4,
    icon: <IoIosRocket />,
    title: "Performance",
    disc: "Faster loading and a smoother experience on every device.",
    features: [
      "Image optimization",
      "Lean, efficient code",
      "Core Web Vitals checks",
    ],
  },
];

const Services = () => {
  return (
    <section id="services">
      <div className="topSection">
        <h5>What I Offer</h5>
        <h2>Services</h2>
      </div>
      <div className="container">
        <div className={containerServices}>
          {servicesData.map((el) => (
            <article key={el.id} className={card}>
              <div className={icon} aria-hidden="true">
                {el.icon}
              </div>
              <h3>{el.title}</h3>
              <p className="text-light">{el.disc}</p>
              <ul className={features}>
                {el.features.map((item) => (
                  <li key={item}>
                    <FaCheck aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <div className={cta}>
          <a href="#contact" className="btn btn-primary">
            Discuss Your Project
          </a>
        </div>
      </div>
    </section>
  );
};

export default Services;
