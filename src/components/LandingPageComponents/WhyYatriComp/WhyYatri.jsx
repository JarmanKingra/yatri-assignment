import styles from "./styles.module.css";
import Image from "next/image";

export default function WhyYatri() {
  return (
    <div className={styles.container}>
      <div className={styles.content}>
        {/* LEFT IMAGE */}
        <div className={styles.left}>
          <Image
            style={{ objectFit: "contain" }}
            src="/Group 1686551986.png"
            alt="car"
            width={400}
            height={250}
          />
        </div>

        {/* RIGHT FEATURES */}
        <div className={styles.right}>
          <h2>
            WHY <span>YATRI</span> ?
          </h2>
          <div className={styles.item}>
            <Image src="/bolt.png" alt="taxi" width={40} height={40} />
            <div>
              <h4>FAST RESPONSE TIME</h4>
              <p>
                Experience The Best Car Rental Service With Driver For Local Or
                Outstation Trips. Enjoy Prompt Response Times And Seamless Car
                Hire Service, Ensuring You Get On The Road Quick
              </p>
            </div>
          </div>

          <div className={styles.item}>
            <Image src="/people.jpg" alt="taxi" width={40} height={40} />
            <div>
              <h4>VAST FLEET</h4>
              <p>
                We Offer A Wide Range Of Rental Cars Including Sedans, SUVs,
                MUVs, Premium Sedans, And Tempo Travellers To Meet All Your Car
                Hire Needs.
              </p>
            </div>
          </div>

          <div className={styles.item}>
            <Image src="/Vector.png" alt="taxi" width={40} height={40} />
            <div>
              <h4>EASY TO ORDER</h4>
              <p>
                Easily Book A Cab Online Through Our User-Friendly Website,
                Mobile Application, Or By Calling Our Customer Support Team.
              </p>
            </div>
          </div>

          <div className={styles.item}>
            <Image src="/paid.png" alt="taxi" width={40} height={40} />
            <div>
              <h4>GREAT TARIFFS</h4>
              <p>
                Rent A Car At The Lowest Rates! Our Car Hire Tariffs Are Highly
                Competitive Compared To Other Operators. Book Online Cabs At The
                Best Prices With Yatri Car Rental.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
