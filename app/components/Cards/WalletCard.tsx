import { ArrowUpRight } from "lucide-react";
import type { ResolvedCard } from "~/components/data/FinanceCard.server";
import { Badge } from "~/components/ui/Badge";

interface WalletCardProps {
  card: ResolvedCard;
}

export function WalletCard({ card }: WalletCardProps) {
  return (
    <div className="w-full flex-1 flex flex-col gap-1.5 pt-1.5 rounded-2xl bg-[#F2F3F4] p-0 dark:bg-gray-900">
      <h3 className="px-2 text-sm font-semibold text-gray-900 bg-transparent dark:text-white">
        {card.title}
      </h3>

      <div className="rounded-xl flex-1 bg-white pl-0 mb-0 mr-0 dark:bg-gray-950">
        <div className="flex items-center gap-2">
          <span className="text-2xl pl-0">👛</span>
          <div>
            <p className="text-xs text-gray-500">{card.balanceLabel}</p>
            <p className="text-2xl font-semibold text-gray-900 dark:text-white">
              {card.balanceText} 
            </p>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-4 text-sm dark:border-gray-800">
          <span className="flex items-center gap-2 text-gray-500">
            {card.footer.text}
            {card.footer.badge && (
              <Badge text={card.footer.badge.value} color={card.footer.badge.color} />
            )}
          </span>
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
