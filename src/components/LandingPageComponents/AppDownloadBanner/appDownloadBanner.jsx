import styles from "./styles.module.css";
import Image from "next/image";

export default function AppDownloadBanner() {
  return (
    <div className={styles.container}>
      {/* LEFT */}
      <div className={styles.left}>
        <div className={styles.phones}>
          <Image
            style={{ objectFit: "contain" }}
            src="/Group 1686552011.png"
            alt=""
            width={220}
            height={320}
          />
        </div>

        <div className={styles.text}>
          <h2>
            GET YOUR <br />
            <span>YATRI CABS</span> <br />
            APP NOW!
          </h2>

          <p>
            USE CODE <b>WELCOMEYATRI</b> AND <br />
            GET <b>FLAT 05% OFF*</b> ON YOUR FIRST INTERCITY RIDE
          </p>

          <h4>Download Now!</h4>

          <div className={styles.stores}>
            <Image
              style={{ objectFit: "contain" }}
              src="/image 6.png"
              alt=""
              width={140}
              height={40}
            />
            <Image
              style={{ objectFit: "contain" }}
              src="/image 7.png"
              alt=""
              width={140}
              height={40}
            />
          </div>
        </div>
      </div>

      {/* RIGHT */}
      <div className={styles.right}>
        <h2>
          BECOME A <span>DRIVER</span> PARTNER
        </h2>

        <p>
          Join <b>Yatri Car Rental</b> and attach your car to our platform. Earn
          more by serving our passengers and benefit from our extensive customer
          base.
        </p>

        <button className={styles.btn}>DOWNLOAD THE APP</button>
      </div>
    </div>
  );
}
