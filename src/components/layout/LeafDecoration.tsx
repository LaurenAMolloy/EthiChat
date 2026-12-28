/**
 * The plants at the bottom of the start screen. They are only decoration, so
 * screen readers skip them, and they are hidden on smaller screens, where
 * there is no space beside the text.
 */
export function LeafDecoration() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 hidden overflow-hidden lg:block"
    >
      {/* Only from 1280px, when the left margin is wide enough for it. */}
      <svg
        viewBox="0 0 138 124"
        className="absolute bottom-[4.5rem] -left-7 hidden w-[8.625rem] xl:block"
      >
        <path
          d="M0 124Q38 18 138 0Q104 98 0 124Z"
          className="fill-lilac-leaf/70"
        />
        <path
          d="M0 124L132 5"
          className="stroke-primary/30"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>

      <svg viewBox="0 0 320 330" className="absolute right-0 bottom-0 w-80">
        <path d="M160 118Q108 78 122 12Q178 56 160 118Z" className="fill-lilac-leaf" />
        <path
          d="M150 330Q150 220 159 118"
          className="fill-none stroke-yes/60"
          strokeWidth="4"
        />
        <path d="M158 214Q165 90 299 65Q285 205 158 214Z" className="fill-leaf" />
        <path d="M155 294Q130 150 12 146Q25 270 155 294Z" className="fill-leaf-light" />
        <path d="M158 340Q195 265 287 272Q250 345 158 340Z" className="fill-lilac-leaf" />
      </svg>
    </div>
  );
}
