import type { LinkProps } from "react-router-dom";
import { Link } from "react-router-dom";
import { usePageTransition } from "../contexts/PageTransitionContext";

type TransitionLinkProps = LinkProps & {
  children: React.ReactNode;
};

export function TransitionLink({ to, onClick, children, ...rest }: TransitionLinkProps) {
  const { transitionTo } = usePageTransition();

  return (
    <Link
      to={to}
      onClick={(event) => {
        onClick?.(event);
        if (event.defaultPrevented) return;
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        if (event.currentTarget.target && event.currentTarget.target !== "_self") return;

        event.preventDefault();
        transitionTo(to.toString());
      }}
      {...rest}
    >
      {children}
    </Link>
  );
}
