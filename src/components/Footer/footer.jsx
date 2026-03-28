import styles from "./styles.module.css";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className={styles.container}>
      {/* LOGO */}
      <div className={styles.logo}>
        <Image
          src="/WhatsApp Image 2023-09-24 at 12.03 3.svg"
          alt="logo"
          width={120}
          height={40}
        />
      </div>

      {/* NAV LINKS */}
      <div className={styles.links}>
        <a href="#">Home</a>
        <a href="#">About</a>
        <a href="#">Services</a>
        <a href="#">Career</a>
        <a href="#">Contact</a>
        <a href="#">Privacy Policy</a>
        <a href="#">Terms & Condition</a>
      </div>

      {/* COPYRIGHT */}
      <p className={styles.copy}>All Copyrights are reserved by YATRI CABS</p>
    </footer>
  );
}
