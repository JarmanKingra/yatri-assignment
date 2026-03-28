import styles from "./styles.module.css";
import Image from "next/image";

export default function FeaturesBar() {
  return (
    <div className={styles.container}>
      {/* ITEM 1 */}
      <div className={styles.item}>
        <Image
          style={{ objectFit: "contain" }}
          src="/Group 1000001863.png"
          alt="icon"
          width={40}
          height={40}
        />
        <h3>RETURN FARE, NOT FAIR!</h3>
        <p>
          Why pay for return journey when you are travelling one way? Now get
          discounted AC taxi at just half of the round trip cost.
        </p>
      </div>

      <div className={styles.divider}></div>

      {/* ITEM 2 */}
      <div className={styles.item}>
        <Image
          style={{ objectFit: "contain" }}
          src="/Group 1686551829.png"
          alt="icon"
          width={40}
          height={40}
        />
        <h3>GPS BASED BILLING SYSTEM</h3>
        <p>
          GPS data captures actual distance and time travelled, reducing chances
          of billing discrepancies.
        </p>
      </div>

      <div className={styles.divider}></div>

      {/* ITEM 3 */}
      <div className={styles.item}>
        <Image
          style={{ objectFit: "contain" }}
          src="/driving.jpg"
          alt="icon"
          width={40}
          height={40}
        />
        <h3>NOW AVAILABLE ROUTES ARE!</h3>
        <p>
          Lucknow | Gorakhpur | Varanasi <br />
          Ayodhya | Allahabad | Bareilly
        </p>
      </div>
    </div>
  );
}
