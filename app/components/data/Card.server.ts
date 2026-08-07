//importation du data.json et typage des données.

import rawData from "./data.json";

export type CurrencyCode = "XAF" | (string & {});

/** Un montant n'est jamais une chaîne formatée : le formatage est une décision de rendu. */
export interface Money {
  value: number;
  currency: CurrencyCode;
}

export type AccentToken = "accent-1" | "accent-2" | "accent-3";
export type Tone = "success" | "neutral" | "danger";
export type CardVariant = "goal" | "wallet" | "savingsBox" | "invest";




// Blocs de la carte
 
export interface CardBalance {
  labelKey: string;
  amount: Money;
}

// Métrique secondaire à droite du solde (cash bonus, intérêts cumulés…).
export interface CardHighlight {
  labelKey: string;
  amount: Money;
  tone: Tone;
}

export interface BreakdownItem {
  id: string;
  label: string;
  amount: Money;
  accent: AccentToken;
}

export interface CardBreakdown {
  showProgress: boolean;
  items: BreakdownItem[];
}

/** Union discriminée : un seul composant `CardFooter` couvre les trois formes. */
export type CardFooterInfo =
  | { type: "count"; i18nKey: string; source: "breakdown.items"; padTo: number }
  | { type: "status"; labelKey: string; value: string; tone: Tone }
  | { type: "note"; i18nKey: string; count: number; padTo: number };

export interface CardAction {
  labelKey: string;
  href: string;
  icon: string;
}

export interface CardFooter {
  info: CardFooterInfo;
  action: CardAction;
}

/* ============================================================================
 * 3. Les 4 variantes
 * ========================================================================== */

interface BaseCard<V extends CardVariant> {
  id: string;
  variant: V;
  title: string;
  illustration: string;
  balance: CardBalance;
  highlight: CardHighlight | null;
  breakdown: CardBreakdown | null;
  footer: CardFooter;
}

/** Solde + bonus + répartition multi-objectifs avec barre segmentée. */
export interface GoalCardData extends BaseCard<"goal"> {
  highlight: CardHighlight;
  breakdown: CardBreakdown;
}

/** Forme minimale : solde seul, footer en badge de statut. */
export interface WalletCardData extends BaseCard<"wallet"> {
  highlight: null;
  breakdown: null;
}

/** Solde + bonus, mais pas de répartition (une tirelire = une enveloppe). */
export interface SavingsBoxCardData extends BaseCard<"savingsBox"> {
  highlight: CardHighlight;
  breakdown: null;
}

/** Même forme que Goal, sémantique différente (intérêts, lignes obligataires). */
export interface InvestCardData extends BaseCard<"invest"> {
  highlight: CardHighlight;
  breakdown: CardBreakdown;
}

export type FinanceCardData =
  | GoalCardData
  | WalletCardData
  | SavingsBoxCardData
  | InvestCardData;

/** Table variante -> type, pratique pour les génériques et les tests. */
export interface CardDataByVariant {
  goal: GoalCardData;
  wallet: WalletCardData;
  savingsBox: SavingsBoxCardData;
  invest: InvestCardData;
}

/* ============================================================================
 * 4. Enveloppe du fichier
 * ========================================================================== */

export interface CurrencyConfig {
  code: CurrencyCode;
  display: "prefix" | "suffix";
  minFractionDigits: number;
  maxFractionDigits: number;
}

export interface ThemeTokens {
  accents: Record<AccentToken, string>;
  tones: Record<Tone, string>;
}

export interface FinanceCardsFile {
  version: string;
  locale: string;
  currency: CurrencyConfig;
  tokens: ThemeTokens;
  cards: FinanceCardData[];
}

/* ============================================================================
 * 5. Chargement + garde-fous
 * ========================================================================== */

/**
 * `as unknown as` assumé : TypeScript infère `string` là où on veut des unions
 * littérales. La cohérence est vérifiée juste après par `validateCard`, en dev.
 * En production réelle, remplacer ce cast par un parse Zod du même schéma.
 */
export const financeCardsFile = rawData as unknown as FinanceCardsFile;

export const CARDS: readonly FinanceCardData[] = financeCardsFile.cards;
export const CURRENCY: CurrencyConfig = financeCardsFile.currency;
export const LOCALE: string = financeCardsFile.locale;
export const TOKENS: ThemeTokens = financeCardsFile.tokens;

const CARD_INDEX: ReadonlyMap<string, FinanceCardData> = new Map(
  CARDS.map((card) => [card.id, card]),
);

/**
 * Invariant métier : la somme des lignes doit égaler le solde affiché.
 * Sinon la barre de progression ment. Vérifié en dev uniquement.
 */
function validateCard(card: FinanceCardData): void {
  if (!card.breakdown) return;
  const sum = sumItems(card.breakdown.items);
  if (Math.abs(sum - card.balance.amount.value) > 0.005) {
    console.warn(
      `[FinanceCards] "${card.id}" : somme des lignes (${sum}) != solde (${card.balance.amount.value}).`,
    );
  }
}

if (process.env.NODE_ENV !== "production") {
  CARDS.forEach(validateCard);
}

/* ============================================================================
 * 6. Gardes de type
 * ========================================================================== */

export const isGoalCard = (c: FinanceCardData): c is GoalCardData =>
  c.variant === "goal";
export const isWalletCard = (c: FinanceCardData): c is WalletCardData =>
  c.variant === "wallet";
export const isSavingsBoxCard = (c: FinanceCardData): c is SavingsBoxCardData =>
  c.variant === "savingsBox";
export const isInvestCard = (c: FinanceCardData): c is InvestCardData =>
  c.variant === "invest";

/** Narrowing structurel : utile côté rendu, indépendamment de la variante. */
export const hasBreakdown = (
  c: FinanceCardData,
): c is FinanceCardData & { breakdown: CardBreakdown } => c.breakdown !== null;

export const hasHighlight = (
  c: FinanceCardData,
): c is FinanceCardData & { highlight: CardHighlight } => c.highlight !== null;

/* ============================================================================
 * 7. Sélecteurs
 * ========================================================================== */

export function getCardById(id: string): FinanceCardData | undefined {
  return CARD_INDEX.get(id);
}

/** Variante fortement typée : `getCardByVariant("goal")` renvoie un `GoalCardData`. */
export function getCardByVariant<V extends CardVariant>(
  variant: V,
): CardDataByVariant[V] | undefined {
  return CARDS.find((c) => c.variant === variant) as
    | CardDataByVariant[V]
    | undefined;
}

export function getCardsByVariant<V extends CardVariant>(
  variant: V,
): CardDataByVariant[V][] {
  return CARDS.filter((c) => c.variant === variant) as CardDataByVariant[V][];
}

/* ============================================================================
 * 8. Formatage
 * ========================================================================== */

export interface FormatMoneyOptions {
  locale?: string;
  minFractionDigits?: number;
  maxFractionDigits?: number;
  /** Masque le code devise (utile dans un tableau où l'unité est en en-tête). */
  omitCurrency?: boolean;
}

/**
 * Volontairement PAS `style: "currency"` : selon la locale, Intl rend XAF en
 * "FCFA" ou "F CFA", alors que la maquette impose "250 652 XAF". On formate le
 * nombre et on colle le code selon `currency.display`.
 */
const formatterCache = new Map<string, Intl.NumberFormat>();

function getFormatter(locale: string, min: number, max: number): Intl.NumberFormat {
  const key = `${locale}|${min}|${max}`;
  let formatter = formatterCache.get(key);
  if (!formatter) {
    formatter = new Intl.NumberFormat(locale, {
      minimumFractionDigits: min,
      maximumFractionDigits: max,
    });
    formatterCache.set(key, formatter);
  }
  return formatter;
}

export function formatMoney(
  amount: Money,
  options: FormatMoneyOptions = {},
): string {
  const {
    locale = LOCALE,
    minFractionDigits = CURRENCY.minFractionDigits,
    maxFractionDigits = CURRENCY.maxFractionDigits,
    omitCurrency = false,
  } = options;

  const formatted = getFormatter(
    locale,
    minFractionDigits,
    maxFractionDigits,
  ).format(amount.value);

  if (omitCurrency) return formatted;

  return CURRENCY.display === "prefix"
    ? `${amount.currency} ${formatted}`
    : `${formatted} ${amount.currency}`;
}

/** "03" pour (3, 2). Le zero-padding vit ici, jamais dans le JSON. */
export function formatCount(count: number, padTo = 2): string {
  return String(count).padStart(padTo, "0");
}

/* ============================================================================
 * 9. Dérivations métier
 * ========================================================================== */

export function sumItems(items: readonly BreakdownItem[]): number {
  return items.reduce((total, item) => total + item.amount.value, 0);
}

export interface ProgressSegment {
  id: string;
  label: string;
  accent: AccentToken;
  /** Part du total, entre 0 et 1. */
  ratio: number;
  /** Largeur CSS prête à l'emploi, ex. "60.11%". */
  width: string;
  /** Token CSS résolu depuis `tokens.accents`. */
  color: string;
}

/**
 * Les pourcentages ne sont pas stockés : ils se déduisent du solde.
 * Une seule source de vérité, donc pas de désynchronisation à l'ajout d'une ligne.
 */
export function getProgressSegments(
  card: FinanceCardData,
): ProgressSegment[] {
  if (!card.breakdown || !card.breakdown.showProgress) return [];

  const items = card.breakdown.items;
  const total = card.balance.amount.value || sumItems(items);
  if (total <= 0) return [];

  return items.map((item) => {
    const ratio = item.amount.value / total;
    return {
      id: item.id,
      label: item.label,
      accent: item.accent,
      ratio,
      width: `${(ratio * 100).toFixed(2)}%`,
      color: TOKENS.accents[item.accent],
    };
  });
}

/** Nombre à injecter dans le footer, quelle que soit la forme de `info`. */
export function getFooterCount(card: FinanceCardData): number | null {
  const { info } = card.footer;
  switch (info.type) {
    case "count":
      return card.breakdown?.items.length ?? 0;
    case "note":
      return info.count;
    case "status":
      return null;
  }
}

/**
 * Rendu du footer prêt à consommer côté composant.
 * `t` est ta fonction i18n ; en son absence, on renvoie la clé brute.
 */
export type Translate = (key: string, vars?: Record<string, string>) => string;

export interface ResolvedFooter {
  text: string;
  badge: { value: string; color: string } | null;
  action: CardAction & { label: string };
}

export function resolveFooter(
  card: FinanceCardData,
  t: Translate = (key) => key,
): ResolvedFooter {
  const { info, action } = card.footer;
  const resolvedAction = { ...action, label: t(action.labelKey) };

  if (info.type === "status") {
    return {
      text: t(info.labelKey),
      badge: { value: info.value, color: TOKENS.tones[info.tone] },
      action: resolvedAction,
    };
  }

  const count = getFooterCount(card) ?? 0;
  return {
    text: t(info.i18nKey, { count: formatCount(count, info.padTo) }),
    badge: null,
    action: resolvedAction,
  };
}

/** Vue complète, prête pour le rendu : le composant n'a plus qu'à mapper du JSX. */
export interface ResolvedCard {
  id: string;
  variant: CardVariant;
  title: string;
  illustration: string;
  balanceLabel: string;
  balanceText: string;
  highlight: { label: string; text: string; color: string } | null;
  segments: ProgressSegment[];
  items: Array<BreakdownItem & { amountText: string; color: string }>;
  footer: ResolvedFooter;
}

export function resolveCard(
  card: FinanceCardData,
  t: Translate = (key) => key,
): ResolvedCard {
  return {
    id: card.id,
    variant: card.variant,
    title: card.title,
    illustration: card.illustration,
    balanceLabel: t(card.balance.labelKey),
    balanceText: formatMoney(card.balance.amount),
    highlight: card.highlight
      ? {
          label: t(card.highlight.labelKey),
          text: formatMoney(card.highlight.amount),
          color: TOKENS.tones[card.highlight.tone],
        }
      : null,
    segments: getProgressSegments(card),
    items:
      card.breakdown?.items.map((item) => ({
        ...item,
        amountText: formatMoney(item.amount),
        color: TOKENS.accents[item.accent],
      })) ?? [],
    footer: resolveFooter(card, t),
  };
}