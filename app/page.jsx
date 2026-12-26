import styles from "./page.module.css";
import Description from "./components/Description";
import Profile from "./components/Profile";

export default function Home() {
  return (
    <main className={styles.homePage}>
        <section className={styles.profile}>
            <Profile />
            <Description />
        </section>
        
    </main>
  );
}
