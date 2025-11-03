import { cn } from "@/lib/cn";
import React, { HTMLAttributes } from "react";
import { Slot } from "@radix-ui/react-slot";

type ButtonProps = HTMLAttributes<HTMLButtonElement> & {
    asChild?: boolean;
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, asChild, ...props }, ref) => {
        const Component = asChild ? Slot : "button";

        return (
            <Component
                className={cn(
                    "w-fit disabled:cursor-none whitespace-nowrap font-semibold disabled:opacity-40 transition-all ease-out text-sm cursor-pointer px-3 py-2",
                    className
                )}
                {...props}
                ref={ref}
            />
        );
    }
);

Button.displayName = "Button";