import type { Route } from "./+types/FinanceCard";
import { getCardById, resolveCard } from "~/components/data/FinanceCard.server";
import { GoalSavings } from "~/components/Cards/GoalSavings";
import { t } from "~/i18n";
import { InvestCard } from "~/components/Cards/InvestCard";
import { WalletCard }  from "~/components/Cards/WalletCard";
import { SavingBoxCard } from "~/components/Cards/SavingBoxCard";

export function loader() {
  const goalCard = getCardById("goal-savings");
  const investCard = getCardById("bond-investment");
  const walletCard = getCardById("wallet");
  const savingboxCard = getCardById("savings-box");
  if (!goalCard || !investCard || !walletCard || !savingboxCard) {
    throw new Response("Card not found", { status: 404 });
  }
  return {
    goalCard: resolveCard(goalCard, t),
    investCard: resolveCard(investCard, t),
    walletCard: resolveCard(walletCard, t),
    savingboxCard: resolveCard(savingboxCard, t)
  };
}

export default function FinanceCard({ loaderData }: Route.ComponentProps) {
  return (
    <main className="grid grid-cols-1 grid place-items-center bg-[#E5E5E5] grid h-screen  gap-4" >
      <div className="flex flex-col gap-3">
        <div>
          <GoalSavings card={loaderData.goalCard} />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="flex flex-1 w-full mb-1">
             <WalletCard card={loaderData.walletCard} />
          </div>
          <div className="flex flex-1">
            <SavingBoxCard card={loaderData.savingboxCard} />
          </div>
        </div>
        <div>
          <InvestCard card={loaderData.investCard} />
        </div>
      </div>  
    </main>
  );
}
//flex items-center justify-center p-8
