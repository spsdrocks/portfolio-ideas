"use client";

import FlexibleContainer from "./containers/FlexibleContainer";
import Button from "./inputs/Button";
import styles from "./Profile.module.css";

function SocialsButton({ href, imgSrc, altText, linkText }) {
    return (
        <Button size={1.25} onClick={() => window.open(href, "_blank")}>
            <img src={imgSrc} alt={altText} className={styles.socialsIcon} />
            {linkText}
        </Button>
    );
}

export default function Profile() {
    return (
        <FlexibleContainer className={styles.profile}>
            <img src="https://i.imgur.com/KbqhDin.jpg" alt="Profile Image" className={styles.profileImage} />

            <div className={styles.socialLinks}>
                <SocialsButton 
                    href="https://www.linkedin.com/in/simonduke06/" 
                    imgSrc="https://similarpng.com/_next/image?url=https%3A%2F%2Fimage.similarpng.com%2Ffile%2Fsimilarpng%2Fvery-thumbnail%2F2020%2F05%2FIcon-Linkedin-PNG.png&w=3840&q=75" 
                    altText="LinkedIn Icon" 
                    linkText="LinkedIn" />
                <SocialsButton 
                    href="https://github.com/spsdrocks" 
                    imgSrc="https://cdn-icons-png.flaticon.com/512/25/25231.png" 
                    altText="GitHub Icon" 
                    linkText="GitHub" />
                <SocialsButton 
                    href="https://www.instagram.com/s_duke_06/" 
                    imgSrc="https://cdn-icons-png.flaticon.com/512/5968/5968776.png" 
                    altText="Instagram Icon" 
                    linkText="Instagram" />
            </div>
                
        </FlexibleContainer>
    );
}
