import { ArrowUpRight } from "lucide-react";
import type { ResolvedCard } from "~/components/data/FinanceCard.server";

interface SavingBoxCardProps {
  card: ResolvedCard;
}

export function SavingBoxCard({ card }: SavingBoxCardProps) {
  return (
    <div className="w-full flex-1 flex flex-col gap-1.5 pt-1.5 rounded-2xl p-0 bg-[#F2F3F4] dark:bg-gray-900">
      <h3 className="px-2 text-sm font-semibold text-gray-900 dark:text-white">
        {card.title}
      </h3>

      <div className="rounded-xl bg-white p-9 mb-0 ml-0 dark:bg-gray-950">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🐷</span>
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
