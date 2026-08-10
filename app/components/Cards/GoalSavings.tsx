import { ArrowUpRight } from "lucide-react";
import type { ResolvedCard } from "~/components/data/FinanceCard.server";

interface GoalSavingsProps {
  card: ResolvedCard;
}

export function GoalSavings({ card }: GoalSavingsProps) {
  return (
    <div className="w-full rounded-2xl bg-[#F2F3F4] p-0 dark:bg-gray-900">
      <h3 className="mb-3 pl-3  pt-2 text-sm font-semibold text-gray-900 dark:text-white">
        {card.title}
      </h3>

      <div className="rounded-xl bg-white p-5 dark:bg-gray-950">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-2">
            <svg viewBox="0 0 64 64" className="h-8 w-8" aria-hidden="true">
              <path
                d="M32 38 C32 28 30 20 27 12"
                stroke="#8B8B8B"
                strokeWidth="2"
                fill="none"
                strokeLinecap="round"
              />
              <ellipse cx="22" cy="16" rx="9" ry="6" fill="#86C671" transform="rotate(-35 22 16)" />
              <ellipse cx="33" cy="9" rx="9" ry="6" fill="#9ED987" transform="rotate(20 33 9)" />
              <g fill="#F5B544">
                <rect x="12" y="46" width="40" height="8" rx="4" />
                <rect x="12" y="40" width="40" height="8" rx="4" />
                <rect x="12" y="34" width="40" height="8" rx="4" />
              </g>
              <ellipse cx="32" cy="34" rx="20" ry="6" fill="#FBCB6E" />
              <ellipse cx="32" cy="34" rx="9" ry="3" fill="#E2A73E" />
            </svg>
            <div>
              <p className="text-xs text-gray-500">{card.balanceLabel}</p>
              <p className="text-2xl font-semibold text-gray-900 dark:text-white">
                {card.balanceText}
              </p>
            </div>
          </div>

          {card.highlight && (
            <p className="text-sm text-gray-500">
              {card.highlight.label}:{" "}
              <span
                className="font-medium"
                style={{ color: card.highlight.color }}
              >
                {card.highlight.text}
              </span>
            </p>
          )}
        </div>

        {card.segments.length > 0 && (
          <div className="mt-4 flex h-2 w-full overflow-hidden rounded-full bg-gray-100 dark:bg-gray-800">
            {card.segments.map((segment) => (
              <div
                key={segment.id}
                style={{ width: segment.width, backgroundColor: segment.color }}
              />
            ))}
          </div>
        )}

        <ul className="mt-4 space-y-2">
          {card.items.map((item) => (
            <li
              key={item.id}
              className="flex items-center justify-between text-sm text-gray-700 dark:text-gray-300"
            >
              <span className="flex items-center gap-2">
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: item.color }}
                />
                {item.label}
              </span>
              <span className="font-medium">{item.amountText}</span>
            </li>
          ))}
        </ul>

        <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-4 text-sm dark:border-gray-800">
          <span className="text-gray-500">{card.footer.text}</span>
          <a
            href={card.footer.action.href}
            className="flex items-center gap-1 font-medium text-[#AC8CFF]"
          >
            {card.footer.action.label}
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </div>
  );
}
// i drastically lack the basics. i could have learned
// typescripe and react router ever since