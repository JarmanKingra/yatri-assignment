import styles from "./styles.module.css"
export default function CarTypesTable() {
  return (
    <div className={styles.container}>
  
  <div className={styles.col}>
    <div className={styles.header}>CAR TYPE</div>
    <div>AC Sedans</div>
    <div>AC Hatchbacks</div>
    <div>AC SUV</div>
  </div>

  <div className={styles.col}>
    <div className={styles.header}>MODEL INCLUDES</div>
    <div>Etios, Amaze, Dzire etc.</div>
    <div>Wagon R, Celerio, Micra etc.</div>
    <div>Ertiga, Xylo etc.</div>
  </div>

  <div className={styles.col}>
    <div className={styles.header}>PASSENGERS</div>
    <div>4 Pax</div>
    <div>4 Pax</div>
    <div>6-7 Pax</div>
  </div>

  <div className={styles.col}>
    <div className={styles.header}>IDEAL FOR</div>
    <div>Comfortable trips with small families</div>
    <div>Budget trips over short distances</div>
    <div>Premium trips with large families</div>
  </div>

  <div className={styles.col}>
    <div className={styles.header}>FARE</div>
    <div>Rs.11/KM</div>
    <div>Rs.11/KM</div>
    <div>Rs.13/KM</div>
  </div>

</div>
  );
}