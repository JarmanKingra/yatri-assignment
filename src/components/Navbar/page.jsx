"use client";

import Image from "next/image";
import styles from "./styles.module.css";

export default function Navbar() {
  return (
    <nav className={styles.navbar}>
      {/* LEFT LOGO */}
      <div className={styles.logo}>
        <Image
          src="/WhatsApp Image 2023-09-24 at 12.03 3.svg"
          alt="logo"
          width={160}
          height={40}
          className={styles.logoImg}
        />
      </div>

      {/* CENTER */}
      <div className={styles.center}>
        <div className={styles.mobNumber}>
          <Image
            src="/Group 1686551808.png"
            alt="phone"
            width={300}
            height={40}
          />
        </div>
      </div>

      {/* RIGHT */}
      <div className={styles.right}>
        <div className={styles.download}>
          <Image
            style={{ objectFit: "contain" }}
            src="/Group 1686551415.png"
            alt="download"
            width={82}
            height={83}
          />
        </div>

        {/* userpart */}
        <div className={styles.user}>
          <Image
            style={{ objectFit: "contain" }}
            src="/Group 1686551446.png"
            alt="user"
            width={70}
            height={70}
          />
        </div>
      </div>
    </nav>
  );
}
