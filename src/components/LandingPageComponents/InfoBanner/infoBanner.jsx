import styles from "./styles.module.css";
import Image from "next/image";

export default function InfoBanner() {
  return (
    <div className={styles.wrapper}>
      <div className={styles.card}>
        
        {/* LEFT */}
        <div className={styles.block}>
          <h2>Transparent Billing</h2>
          <p>GPS Based Billing | No Km Tampering</p>
        </div>

        <div className={styles.divider} />

        {/* CENTER */}
        <div className={styles.blockCenter}>
          <p className={styles.download}>Download Now!</p>
          <div className={styles.storeBtns}>
            <Image style={{ objectFit: "contain" }} src="/image 6.png" alt="play" width={140} height={40}/>
            <Image style={{ objectFit: "contain" }} src="/image 7.png" alt="store" width={140} height={40}/>
          </div>
        </div>

        <div className={styles.divider} />

        {/* RIGHT */}
        <div className={styles.block}>
          <h2>No return fare</h2>
          <p>Oneway Cab Fare | No Hidden Charges</p>
        </div>

      </div>
    </div>
  );
}