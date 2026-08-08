import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  InputHTMLAttributes,
  ReactNode,
  SelectHTMLAttributes,
  TextareaHTMLAttributes
} from "react";
import { cn } from "../lib/utils";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

type ButtonVariant = "primary" | "secondary" | "ghost" | "glass";
type ButtonSize = "sm" | "md" | "lg";

type BadgeVariant = "default" | "accent" | "success" | "warning" | "danger";

type CardVariant = "default" | "elevated" | "glass";

const buttonBase =
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 focus-visible:ring-offset-2 focus-visible:ring-offset-ink-950 disabled:cursor-not-allowed disabled:opacity-60";

const buttonVariants: Record<ButtonVariant, string> = {
  primary: "bg-brand-500 text-white shadow-glow hover:bg-brand-400",
  secondary: "border border-white/10 bg-white/5 text-text-primary hover:bg-white/10",
  ghost: "bg-transparent text-text-secondary hover:text-text-primary hover:bg-white/5",
  glass: "border border-white/10 bg-white/10 text-white backdrop-blur-md hover:bg-white/15"
};

const buttonSizes: Record<ButtonSize, string> = {
  sm: "px-3.5 py-2 text-sm",
  md: "px-5 py-3 text-sm",
  lg: "px-6 py-3.5 text-base"
};

const badgeVariants: Record<BadgeVariant, string> = {
  default: "border-white/10 bg-white/5 text-text-secondary",
  accent: "border-brand-400/30 bg-brand-500/15 text-brand-300",
  success: "border-emerald-400/30 bg-emerald-500/15 text-emerald-300",
  warning: "border-amber-400/30 bg-amber-500/15 text-amber-300",
  danger: "border-rose-400/30 bg-rose-500/15 text-rose-300"
};

const cardVariants: Record<CardVariant, string> = {
  default: "border border-white/10 bg-ink-900/70 shadow-lg backdrop-blur-xl",
  elevated: "border border-white/10 bg-ink-900/80 shadow-xl backdrop-blur-xl",
  glass: "border border-white/10 bg-white/10 shadow-md backdrop-blur-2xl"
};

export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8", className)}>{children}</div>;
}

export function SectionTitle({
  eyebrow,
  title,
  description,
  align = "left"
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}) {
  const alignment = align === "center" ? "mx-auto text-center" : "text-left";

  return (
    <div className={cn("max-w-3xl", alignment)}>
      {eyebrow ? (
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-brand-400">{eyebrow}</p>
      ) : null}
      <h2 className="mt-3 font-display text-3xl font-semibold text-text-primary sm:text-4xl">{title}</h2>
      {description ? <p className="mt-4 text-base leading-7 text-text-secondary">{description}</p> : null}
    </div>
  );
}

export function Badge({
  children,
  className,
  variant = "default"
}: {
  children: ReactNode;
  className?: string;
  variant?: BadgeVariant;
}) {
  return (
    <span className={cn("inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium backdrop-blur", badgeVariants[variant], className)}>
      {children}
    </span>
  );
}

export function Button({
  children,
  className,
  variant = "primary",
  size = "md",
  as = "button",
  href,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    children: ReactNode;
    className?: string;
    variant?: ButtonVariant;
    size?: ButtonSize;
    as?: "button" | "link";
    href?: string;
  }) {
  const classes = cn(buttonBase, buttonVariants[variant], buttonSizes[size], className);

  if (as === "link" && href) {
    const isExternal = /^(https?:|mailto:|tel:|\/\/)/.test(href);
    if (isExternal) {
      return (
        <a className={classes} href={href}>
          {children}
        </a>
      );
    }

    return (
      <Link className={classes} to={href}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}

export function Card({
  children,
  className,
  variant = "default"
}: {
  children: ReactNode;
  className?: string;
  variant?: CardVariant;
}) {
  return <div className={cn("rounded-2xl p-6", cardVariants[variant], className)}>{children}</div>;
}

export function Input(props: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      className={cn(
        "w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-text-primary placeholder:text-slate-400 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-500/40",
        props.className
      )}
    />
  );
}

export function Textarea(props: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      {...props}
      className={cn(
        "w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-text-primary placeholder:text-slate-400 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-500/40",
        props.className
      )}
    />
  );
}

export function Select(
  props: SelectHTMLAttributes<HTMLSelectElement> & {
    options: Array<{ label: string; value: string }>;
  }
) {
  const { options, className, ...rest } = props;
  return (
    <select
      {...rest}
      className={cn(
        "w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-text-primary focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-500/40",
        className
      )}
    >
      {options.map((option) => (
        <option key={option.value} value={option.value} className="bg-ink-900">
          {option.label}
        </option>
      ))}
    </select>
  );
}

export function Reveal({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.45, delay }}
    >
      {children}
    </motion.div>
  );
}

export function PageLoader() {
  return (
    <div className="grid min-h-[60vh] place-items-center py-20">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
        className="h-8 w-8 rounded-full border-2 border-brand-400 border-t-transparent"
      />
    </div>
  );
}

