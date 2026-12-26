import FlexibleContainer from "./containers/FlexibleContainer";
import styles from "./Description.module.css";

export default function Description() {
    return (
        <FlexibleContainer size="lg" className={styles.description}>
            <h1>I'm Simon</h1>
            <p>I am currently a student at the University of British Columbia studying sciences. My main interests there are computer science and data science. I often work in Java, C, C++, R, and Python. I have experience with web development in the form of apps using HTML, CSS, JavaScript, and React. I am also profficient in source control and Docker.</p>
            <p>Beyond my interest in computer science I am a rock climber of over 10 years. Through this I have worked as a climbing coach. Check my Linkedin for more on my skills and experience.</p>
        </FlexibleContainer>
    );
}
