import { Icon } from "./icon";

/** Liste de questions dépliables, sans JavaScript. La première est ouverte. */
export function Accordion({
  items,
}: {
  items: { question: string; answer: string }[];
}) {
  return (
    <div className="border-t border-line">
      {items.map(({ question, answer }, index) => (
        <details
          key={question}
          open={index === 0}
          className="group border-b border-line"
        >
          <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 text-[15px] font-medium hover:text-forest [&::-webkit-details-marker]:hidden">
            {question}
            <Icon
              name="plus"
              className="size-[18px] transition-transform group-open:rotate-45"
            />
          </summary>
          <p className="max-w-[43em] pr-10 pb-5 text-[15px] leading-relaxed text-muted">
            {answer}
          </p>
        </details>
      ))}
    </div>
  );
}
