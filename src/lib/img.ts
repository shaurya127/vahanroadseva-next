export const PHOTO = {
  services: { w: 1200, h: 805, sizes: [640, 960] },
  fleet: { w: 1200, h: 896, sizes: [640, 960] },
  story: { w: 1200, h: 896, sizes: [640, 960] },
  storyWide: { w: 1600, h: 893, sizes: [960] },
  steps: { w: 1000, h: 1000, sizes: [480, 720] },
} as const;

type Kind = keyof typeof PHOTO;

export function photo(kind: Kind, path: string, sizes: string) {
  const p = PHOTO[kind];
  return {
    src: `${path}.webp`,
    srcSet: [...p.sizes.map((w) => `${path}-${w}.webp ${w}w`), `${path}.webp ${p.w}w`].join(", "),
    sizes,
    width: p.w,
    height: p.h,
    loading: "lazy" as const,
    decoding: "async" as const,
  };
}
