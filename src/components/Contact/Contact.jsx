import { MdOutlineEmail } from "react-icons/md";
import { RiMessengerLine } from "react-icons/ri";
import { BsWhatsapp } from "react-icons/bs";
import emailjs from "@emailjs/browser";
import { useState } from "react";

import styles from "./styles.module.css";

const { containerContact, contactOptions, contactOption } = styles;

const ContactData = [
  {
    id: 1,
    icon: <MdOutlineEmail />,
    title: "Email",
    info: "mahmedkamel388@gmail.com",
    link: "https://mail.google.com/mail/?view=cm&fs=1&to=mahmedkamel388@gmail.com",
  },
  {
    id: 2,
    icon: <RiMessengerLine />,
    title: "Messenger",
    info: "Muhammad Kamel",
    link: "https://m.me/noiryami",
  },
  {
    id: 3,
    icon: <BsWhatsapp />,
    title: "WhatsApp",
    info: "011 2101 6866",
    link: "https://api.whatsapp.com/send?phone=201121016866",
  },
];

const Contact = () => {
  const [status, setStatus] = useState("idle"); // idle | sending | success | error

  const sendEmail = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");

    try {
      await emailjs.sendForm(
        "service_v11sb4p",
        "template_9tov0va",
        form,
        "KIbsXtOw371WH0BYk",
      );
      form.reset(); // clear only after a successful send
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact">
      <div className="topSection">
        <h5>Get in Touch</h5>
        <h2>Contact Me</h2>
      </div>

      <div className="container">
        <div className={containerContact}>
          <div className={contactOptions}>
            {ContactData.map((el) => (
              <article key={el.id} className={contactOption}>
                {el.icon}
                <h4>{el.title}</h4>
                <h5>{el.info}</h5>
                <a href={el.link} target="_blank" rel="noopener noreferrer">
                  Send Message
                </a>
              </article>
            ))}
          </div>

          <form onSubmit={sendEmail}>
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              aria-label="Full Name"
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              aria-label="Your Email"
              required
            />
            <textarea
              rows={8}
              name="message"
              placeholder="Enter Your Message"
              aria-label="Your Message"
              required
            ></textarea>
            <button className="btn btn-primary" disabled={status === "sending"}>
              {status === "sending" ? "Sending..." : "Send Message"}
            </button>
            <p
              role="status"
              className={status === "error" ? styles.error : styles.success}
            >
              {status === "success" && "Thanks! Your message was sent."}
              {status === "error" &&
                "Something went wrong. Please try WhatsApp or email."}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
