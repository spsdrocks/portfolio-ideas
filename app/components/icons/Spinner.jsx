import styles from "./Spinner.module.css";

/** size is in em, so the icon scales with the surrounding font size. */
export default function Spinner({ size = 1, className }) {
    const classes = [styles.spinner, className].filter(Boolean).join(" ");

    return (
        <svg
            className={classes}
            style={{ width: `${size}em`, height: `${size}em` }}
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            focusable="false"
        >
            <circle
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="2.5"
                opacity="0.25"
            />
            <path
                d="M22 12a10 10 0 0 0-10-10"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
            />
        </svg>
    );
}
