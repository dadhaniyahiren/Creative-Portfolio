import { useInView } from "../hooks/useInView";
import { useReducedMotion } from "../hooks/useReducedMotion";

export default function RevealBlock({
  as: Tag = "div",
  type = "stagger",
  delay = 0,
  className = "",
  style = {},
  children,
  ...rest
}) {
  const reducedMotion = useReducedMotion();
  const [ref, inView] = useInView(reducedMotion);

  return (
    <Tag
      ref={ref}
      data-reveal={type}
      className={`${className}${inView ? " in-view" : ""}`.trim()}
      style={{
        "--reveal-delay": `${delay}ms`,
        ...style,
      }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
