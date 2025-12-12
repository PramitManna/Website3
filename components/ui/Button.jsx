import { cn } from "@/lib/utils";
import React from "react";

const Button = React.forwardRef(({ className, variant = "primary", size = "default", asChild = false, children, ...props }, ref) => {
    const variants = {
        primary: "bg-primary-900 text-white hover:bg-primary-800 shadow-[var(--shadow-medium)] hover:shadow-[0_0_20px_rgba(45,79,68,0.3)] hover:scale-105 transition-all duration-300 active:scale-95 group",
        secondary: "bg-accent-500 text-primary-950 hover:bg-accent-400 shadow-sm hover:shadow-md hover:scale-105 transition-all duration-300 font-semibold tracking-wide group",
        ghost: "bg-transparent text-primary-900 hover:bg-neutral-100/50 hover:text-primary-800 transition-colors group",
        outline: "bg-transparent border border-neutral-200 text-primary-900 hover:bg-neutral-50 hover:border-primary-900/20 transition-all duration-300 group",
        gradient: "gradient-bg text-white shadow-[var(--shadow-medium)] hover:shadow-[var(--shadow-hard)] hover:scale-105 transition-all duration-300 border-none group",
        white: "bg-white text-primary-900 hover:bg-neutral-50 shadow-[var(--shadow-medium)] hover:shadow-[var(--shadow-hard)] hover:scale-105 transition-all duration-300 group",
    };

    const sizes = {
        default: "h-12 px-8 py-3 text-xs tracking-[0.2em]",
        sm: "h-10 px-5 text-[10px] tracking-[0.2em]",
        lg: "h-14 px-10 text-sm tracking-[0.2em]",
        icon: "h-12 w-12",
    };

    const classes = cn(
        "inline-flex items-center justify-center rounded-full font-bold uppercase transition-all transition-shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-900/25 focus-visible:ring-offset-2 focus-visible:ring-offset-white disabled:pointer-events-none disabled:opacity-50 cursor-pointer will-change-transform",
        variants[variant],
        sizes[size],
        className
    );

    if (asChild) {
        return React.Children.map(children, (child) => {
            if (React.isValidElement(child)) {
                return React.cloneElement(child, {
                    className: cn(classes, child.props.className),
                    ref,
                    ...props,
                });
            }
            return child;
        });
    }

    return (
        <button
            ref={ref}
            className={classes}
            {...props}
        >
            {children}
        </button>
    );
});
Button.displayName = "Button";

export { Button };
