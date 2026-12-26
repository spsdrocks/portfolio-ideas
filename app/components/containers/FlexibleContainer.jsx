"use client";

import { createContext, forwardRef, useContext } from "react";
import styles from "./FlexibleContainer.module.css";

const NestingContext = createContext(null);

const PADDING = {
    sm: "var(--spacing-sm)",
    md: "var(--spacing-md)",
    lg: "var(--spacing-lg)",
};

const SHADOW = {
    none: "none",
    sm: "var(--shadow-sm)",
    md: "var(--shadow-md)",
    lg: "var(--shadow-lg)",
};

// Outer radius minus outer padding keeps nested corners concentric.
// Never drops below the smallest radius token, so deep nesting stays rounded.
const innerRadius = (parent) =>
    `max(var(--border-radius-sm), calc(${parent.radius} - ${parent.padding}))`;

const FlexibleContainer = forwardRef(function FlexibleContainer(
    {
        variant = "secondary",
        size = "md",
        direction = "column",
        elevation = "sm",
        className,
        children,
        ...rest
    },
    ref
) {
    const parent = useContext(NestingContext);

    const padding = PADDING[size];
    const radius = parent ? innerRadius(parent) : "var(--border-radius-lg)";

    const classes = [styles.container, styles[variant], styles[direction], className]
        .filter(Boolean)
        .join(" ");

    const ownStyle = {
        "--container-padding": padding,
        "--container-radius": radius,
        "--container-shadow": SHADOW[elevation],
    };

    return (
        <NestingContext.Provider value={{ radius, padding }}>
            <div
                ref={ref}
                className={classes}
                style={ownStyle}
                {...rest}
            >
                {children}
            </div>
        </NestingContext.Provider>
    );
});

export default FlexibleContainer;
