"use client";

import type { ComponentProps, ElementType, PointerEvent } from "react";

type Props<T extends ElementType> = { as?: T } & ComponentProps<T>;

export function CursorGlow<T extends ElementType = "div">({ as, ...rest }: Props<T>) {
  const Tag = (as || "div") as ElementType;
  const move = (e: PointerEvent<HTMLElement>) => {
    const el = e.currentTarget, r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  const leave = (e: PointerEvent<HTMLElement>) => {
    e.currentTarget.style.setProperty("--mx", "-500px");
    e.currentTarget.style.setProperty("--my", "-500px");
  };
  return <Tag onPointerMove={move} onPointerLeave={leave} {...rest} />;
}
