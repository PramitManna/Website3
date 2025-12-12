"use client";

import { motion } from "framer-motion";

export function FadeIn({ children, delay = 0, duration = 0.5, className }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration, delay, ease: "easeOut" }}
            className={className}
        >
            {children}
        </motion.div>
    );
}

export function SlideUp({ children, delay = 0, className }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 40, filter: "blur(8px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, delay, ease: [0.25, 0.1, 0.25, 1.0] }}
            className={className}
        >
            {children}
        </motion.div>
    );
}

export function InteractiveHoverText({ text, className, delay = 0, as = "div" }) {
    const words = text.split(" ");
    const Component = motion[as] || motion.div;

    const colors = ["#36D17F", "#4A47F5", "#FF5D5D", "#FFB340", "#2EB86F"];

    return (
        <Component className={`inline-block ${className} cursor-default`}>
            {words.map((word, wordIndex) => (
                <span key={wordIndex} className="inline-block whitespace-nowrap mr-[0.25em]">
                    {word.split("").map((letter, letterIndex) => (
                        <motion.span
                            key={letterIndex}
                            initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
                            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                            whileHover={{
                                y: -3,
                                scale: 1.1,
                                rotate: Math.random() * 6 - 3,
                                color: colors[Math.floor(Math.random() * colors.length)],
                                filter: "blur(0px)",
                                transition: { type: "spring", stiffness: 300, damping: 15 }
                            }}
                            viewport={{ once: true }}
                            transition={{
                                duration: 0.8,
                                delay: delay + (wordIndex * 0.1) + (letterIndex * 0.03),
                                ease: [0.2, 0.65, 0.3, 0.9]
                            }}
                            className="inline-block origin-bottom"
                        >
                            {letter}
                        </motion.span>
                    ))}
                </span>
            ))}
        </Component>
    );
}

export function ScaleIn({ children, delay = 0, className }) {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay, ease: "easeOut" }}
            className={className}
        >
            {children}
        </motion.div>
    );
}

export function StaggerContainer({ children, className, stagger = 0.1 }) {
    return (
        <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-50px" }}
            variants={{
                hidden: {},
                show: {
                    transition: {
                        staggerChildren: stagger,
                    },
                },
            }}
            className={className}
        >
            {children}
        </motion.div>
    );
}

export const staggerItem = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

// Micro-interactions
export function HoverFloat({ children, amount = 4, className }) {
    return (
        <motion.div
            whileHover={{ y: -amount }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className={className}
        >
            {children}
        </motion.div>
    );
}

export function TapScale({ children, amount = 0.96, className }) {
    return (
        <motion.div whileTap={{ scale: amount }} className={className}>
            {children}
        </motion.div>
    );
}
