import type { CSSProperties } from "react";

export function Icon({ id, className, style }: { id: string; className?: string; style?: CSSProperties }) {
  return (
    <svg className={className ? `ico ${className}` : "ico"} style={style} aria-hidden="true">
      <use href={`#i-${id}`} />
    </svg>
  );
}

export function v(vars: Record<string, string | number>): CSSProperties {
  return vars as CSSProperties;
}
