import styles from "./styles.module.css";
import Image from "next/image";

export default function WhyChoose() {
  return (
    <div className={styles.container}>
      
      <div className={styles.left}>
        <h2>
          WHY CHOOSE AC BUS OR AC TRAIN <br />
          FOR YOUR <span>ONE-WAY JOURNEY?</span>
        </h2>

        <p>
          Our Oneway Car Rental Service is cheaper than AC Bus and 2-tier AC Train ticket fares. 
          It reduces your travel time, and you travel in your own private space, allowing you to fully enjoy your journey. 
          Our one way taxi will come to your doorstep and take you to your desired destination. 
          So, book your cheapest one way cab from Lucknow to Gorakhpur or Varanasi to Ayodhya with our reliable oneway car rental service with driver. 
          Experience the convenience of our taxi service, where you can rent a car effortlessly and enjoy seamless cab booking.
        </p>
      </div>

      <div className={styles.right}>
        <Image src="/a070d2941104eadb346e764206d3152303d4b169.gif" alt="taxi" width={450} height={350} />
      </div>

    </div>
  );
}