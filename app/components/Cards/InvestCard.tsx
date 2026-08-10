import { ArrowUpRight } from "lucide-react";
import type { ResolvedCard } from "~/components/data/FinanceCard.server";

interface InvestCardProps {
  card: ResolvedCard;
}

export function InvestCard({ card }: InvestCardProps) {
  return (
    <div className="w-full rounded-2xl bg-gray-100 border-none p-0 dark:bg-gray-900">
      <h3 className="mb-3 pl-4 pt-2 rounded-2xl text-sm font-semibold text-gray-900 bg-[#F2F3F4] dark:text-white">
        {card.title}
      </h3>

      <div className="rounded-xl bg-white p-5 dark:bg-gray-950">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🪙</span>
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
