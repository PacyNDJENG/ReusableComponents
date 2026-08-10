import { type RouteConfig, index, route} from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("finance-card", "routes/FinanceCard.tsx"),
] satisfies RouteConfig;

