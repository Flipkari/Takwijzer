const mini = { fill: "none", stroke: "currentColor", strokeWidth: 1.4, strokeLinecap: "round", strokeLinejoin: "round" };

export const Boekje = () => (
  <svg viewBox="0 0 16 16" width="15" height="15" {...mini} aria-hidden="true">
    <path d="M2.5 3.2C4 2.5 5.5 2.5 8 3.6c2.5-1.1 4-1.1 5.5-.4v9.2c-1.5-.7-3-.7-5.5.4-2.5-1.1-4-1.1-5.5-.4V3.2Z" />
    <path d="M8 3.6v9.2" />
  </svg>
);
export const Blaadje = () => (
  <svg viewBox="0 0 16 16" width="15" height="15" {...mini} aria-hidden="true">
    <path d="M3 13C3 7.5 7 3.5 13 3c-.5 6-4.5 10-10 10Z" />
    <path d="M3.5 12.5c2.5-2.5 4.5-4.5 7-7" />
  </svg>
);
export const Kompasje = () => (
  <svg viewBox="0 0 16 16" width="15" height="15" {...mini} aria-hidden="true">
    <circle cx="8" cy="8" r="6.4" />
    <path d="M10.6 5.4 9.2 9.2l-3.8 1.4L6.8 6.8l3.8-1.4Z" />
  </svg>
);

export const USP_ICONEN = [Boekje, Blaadje, Kompasje];
