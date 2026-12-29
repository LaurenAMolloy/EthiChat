/**
 * The leaves beside the question card. Only decoration, so screen readers skip
 * them. Shown from 1280px, when there is room beside the card.
 */
export function QuestionLeaves() {
  return (
    <svg
      viewBox="0 0 180 265"
      aria-hidden="true"
      className="pointer-events-none absolute top-20 right-0 -z-10 hidden w-45 xl:block"
    >
      <path
        d="M40 164Q65 40 200 0Q180 130 40 164Z"
        className="fill-lilac-leaf/80"
      />
      <path
        d="M44 160L190 12"
        className="stroke-primary/30"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M0 155Q75 185 80 265Q8 235 0 155Z"
        className="fill-leaf-light/90"
      />
    </svg>
  );
}
