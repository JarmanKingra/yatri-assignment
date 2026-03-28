import styles from "./styles.module.css";
import Image from "next/image";

export default function WhyOneWay() {
  return (
    <div className={styles.container}>
      <h2>WHY CHOOSE ONE WAY CAB?</h2>

      <div className={styles.content}>
        <div className={styles.box}>
          <ul>
            <li>Instant Booking & Confirmation</li>
            <li>Confirmed Booking Immediately</li>
            <li>No Return Fare For One-Way Trip</li>
            <li>Clean & Professional Cab Services</li>
            <li>Transparent Billing With GPS Based Billing System</li>
          </ul>
        </div>

        <div className={styles.image}>
          <Image
            style={{ objectFit: "contain" }}
            src="/d43c11d76c7db33af616426597e88833 2.png"
            alt="car"
            width={250}
            height={190}
            className={styles.innerImg}
          />
        </div>

        <div className={styles.box}>
          <ul>
            <li>Pick-Up From Your House</li>
            <li>Dedicated Cab Just For You</li>
            <li>Drop To Your Desired Destination</li>
            <li>Completed More Than 20,000+ Oneway Trips</li>
            <li>Multiple Payment Option Including Credit Card.</li>
          </ul>
        </div>
      </div>

      <p className={styles.bottomText}>
        DISCOVER AFFORDABLE TRAVEL WITH OUR SEAMLESS ,<span>INTERCITY CAR RENTAL </span> IN INDIA – WHERE EXCELLENCE MEETS AFFORDABILITY WITH STANDARDIZED RATES IN EVERY CITY. UNLEASH YOUR JOURNEY!
      </p>
    </div>
  );
}
