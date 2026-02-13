import Link, { type LinkProps } from "next/link";
import { usePathname } from "next/navigation";
import { forwardRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type Href = LinkProps["href"];

interface NavLinkCompatProps extends Omit<LinkProps, "href"> {
  href: Href;
  children: ReactNode;
  className?: string;
  activeClassName?: string;
  pendingClassName?: string;
  exact?: boolean;
}

const normalizeHref = (href: Href) => {
  if (typeof href === "string") return href;
  if (typeof href === "object" && href.pathname) return href.pathname;
  return "/";
};

const NavLink = forwardRef<HTMLAnchorElement, NavLinkCompatProps>(
  (
    {
      className,
      activeClassName,
      pendingClassName: _pendingClassName,
      href,
      exact = false,
      children,
      ...props
    },
    ref,
  ) => {
    const pathname = usePathname();
    const targetPath = normalizeHref(href);
    const isActive = exact
      ? pathname === targetPath
      : pathname?.startsWith(targetPath);

    return (
      <Link
        ref={ref}
        href={href}
        className={cn(className, isActive && activeClassName)}
        {...props}
      >
        {children}
      </Link>
    );
  },
);

NavLink.displayName = "NavLink";

export { NavLink };
