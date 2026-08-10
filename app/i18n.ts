const translations: Record<string, string> = {
  "card.balance.total": "Total balance",
  "card.highlight.cashBonus": "Cash bonus",
  "card.highlight.totalInterests": "Total interests",
  "card.footer.status": "Status",
  "card.footer.goalCount": "Total of {count} goals",
  "card.footer.bondCount": "Total of {count} bonds",
  "card.footer.freeWithdrawals": "{count} free withdrawals",
  "card.action.viewDetails": "View details",
};

export function t(key: string, vars: Record<string, string> = {}): string {
  const text = translations[key] ?? key;
  return text.replace(/\{(\w+)\}/g, (_match, name) => vars[name] ?? "");
}
