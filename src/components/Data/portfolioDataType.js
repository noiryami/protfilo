import ecom from "../../assets/ecom.jpg";
import prayer from "../../assets/prayer.jpg";
import geeksOnCalls from "../../assets/geeks.jpg";
import rrc from "../../assets/rrc.png";

const portfolioDataType = [
  {
    id: 1,
    image: ecom,
    title: "Ecommerce Website",
    github: "https://github.com/noiryami/eCommerce1/tree/last",
    demo: "https://e-commerce1-9tjy-2616odicv-muhammad-kamels-projects.vercel.app/",
  },
  {
    id: 2,
    image: prayer,
    title: "Prayer Times Website",
    github: "https://github.com/noiryami/prayer",
    demo: "https://prayer-digkebiam-muhammad-kamels-projects.vercel.app/",
  },
  {
    id: 3,
    image: geeksOnCalls,
    title: "Geeks On Calls",
    github: "", // empty = no GitHub button
    demo: "https://geekson-calls.vercel.app/",
    liveSite: "https://geeksoncalls.ca/",
  },
  {
    id: 4,
    image: rrc,
    title: "Rail Road Construction Canada",
    github: "",
    demo: "https://rrc-five.vercel.app/",
    liveSite: "https://rrcwesterncanada.ca/",
  },
];

export default portfolioDataType;
