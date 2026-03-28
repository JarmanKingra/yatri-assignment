import styles from "./styles.module.css";

export default function Testimonials() {
  return (
    <div className={styles.container}>
      
      <h2>Customer Testimonials</h2>

      <div className={styles.grid}>

        <div className={styles.card}>
          <div className={styles.stars}>★★★★★</div>
          <p>
            I used Yatri Cabs for my one-way trip from Lucknow to Varanasi, and I was genuinely surprised by how much I saved! The 50% off claim is real, and it was significantly cheaper than taking a train. The car was clean, and the driver was professional. Highly recommend!
          </p>
          <h4>Vikram Kulkarni</h4>
          <span>Kalyan, Maharashtra</span>
        </div>

        <div className={styles.card}>
          <div className={styles.stars}>★★★★★</div>
          <p>
            The GPS-based billing system is a game-changer. I always worried about drivers tampering with meters on long intercity rides, but with Yatri Cabs, everything was transparent and real-time. It gave me complete peace of mind. Excellent service for my trip to Ayodhya!
          </p>
          <h4>Rajesh Kumawat</h4>
          <span>Kanpur, Uttar Pradesh</span>
        </div>

        <div className={styles.card}>
          <div className={styles.stars}>★★★★★</div>
          <p>
            Traveling with my family from Gorakhpur to Prayagraj was so comfortable with Yatri Car Rental. We chose an SUV, and it was spacious and well-maintained. The driver was courteous and knowledgeable about the route. It made our pilgrimage hassle-free and enjoyable.
          </p>
          <h4>Anjali Mishra</h4>
          <span>Gorakhpur, Uttar Pradesh</span>
        </div>

        <div className={styles.card}>
          <div className={styles.stars}>★★★★★</div>
          <p>
            As a frequent business traveler, finding a reliable one-way cab service that doesn’t charge for a return journey is crucial. Yatri Cabs delivers exactly that. Their 24/7 support and easy booking process through the app make my life so much simpler. They’re my go-to for intercity travel now.
          </p>
          <h4>Siddharth Vaidya</h4>
          <span>Rohini, Delhi</span>
        </div>

      </div>

    </div>
  );
}