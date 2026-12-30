import Image from "next/image";
import logo from "../../icons/screen2.svg";
import messages from "@/messages/ar.json";
import LoginForm from "./login-form";
import styles from "./login.module.css";

export const metadata = {
  title: `${messages.login.title} | ${messages.brand}`,
  description: messages.login.subtitle,
};

function Contours() {
  return (
    <svg className={styles.contours} viewBox="0 0 660 560" aria-hidden="true">
      {Array.from({ length: 24 }, (_, i) => (
        <path
          key={i}
          d={`M -10 ${150 + i * 17}
              C ${100 + i * 4} ${140 + i * 17}, ${60 + i * 6} ${40 + i * 13}, ${160 + i * 7} ${38 + i * 10}
              S ${275 + i * 13} ${20 + i * 6}, ${290 + i * 15} -20`}
        />
      ))}
    </svg>
  );
}

export default function LoginPage() {
  return (
    <main className={styles.page}>
      <Contours />
      <Contours />
      <section className={styles.card} aria-labelledby="login-title">
        <Image
          className={styles.logo}
          src={logo}
          alt={messages.brand}
          loading="eager"
          unoptimized
        />
        <h1 id="login-title">{messages.login.title}</h1>
        <p className={styles.subtitle}>{messages.login.subtitle}</p>
        <LoginForm labels={messages.login} />
      </section>
    </main>
  );
}
