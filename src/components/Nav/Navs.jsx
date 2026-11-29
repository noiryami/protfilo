import { useEffect, useState } from "react";

import { IoHomeOutline } from "react-icons/io5";
import { LuUserRound, LuCode, LuBriefcase, LuFolderOpen } from "react-icons/lu";
import { BiMessageSquareDetail } from "react-icons/bi";

import styles from "./styles.module.css";

const { navs, active, label } = styles;

const links = [
  { id: "", title: "Home", icon: IoHomeOutline },
  { id: "about", title: "About", icon: LuUserRound },
  { id: "skills", title: "Skills", icon: LuCode },
  { id: "services", title: "Services", icon: LuBriefcase },
  { id: "projects", title: "Projects", icon: LuFolderOpen },
  { id: "contact", title: "Contact", icon: BiMessageSquareDetail },
];

const Navs = () => {
  const [activeId, setActiveId] = useState("");

  // Highlight the section that is currently on screen
  useEffect(() => {
    const onScroll = () => {
      const line = window.innerHeight * 0.4;
      let current = "";

      links.forEach(({ id }) => {
        const section = id && document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= line) {
          current = id;
        }
      });

      // At the very bottom, always highlight the last item
      const page = document.documentElement;
      if (window.innerHeight + window.scrollY >= page.scrollHeight - 2) {
        current = links[links.length - 1].id;
      }

      setActiveId(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <nav className={navs} aria-label="Main">
      {links.map((item) => {
        const Icon = item.icon;
        const isActive = activeId === item.id;
        return (
          <a
            key={item.title}
            href={`#${item.id}`}
            className={isActive ? active : undefined}
            aria-label={item.title}
            aria-current={isActive ? "location" : undefined}
          >
            <Icon aria-hidden="true" />
            <span className={label} aria-hidden="true">{item.title}</span>
          </a>
        );
      })}
    </nav>
  );
};

export default Navs;