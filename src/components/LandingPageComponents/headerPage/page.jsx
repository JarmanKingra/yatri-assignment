import Form from "@/components/Forms/form";
import styles from "./styles.module.css";

export default function HeaderPage() {
  return (
    <div className={styles.wrapper}>
      <div className={styles.hero}>
        {/* LEFT TEXT */}
        <div className={styles.left}>
          <h1>
            INDIA'S <span>LEADING</span> <br />
            <span>ONE WAY INTERCITY</span> <br />
            CAB SERVICE PROVIDER
          </h1>
        </div>

        {/* RIGHT FORM (empty for now) */}
        <Form />
      </div>
    </div>
  );
}
