import {
  Building2,
  ChartColumn,
  DollarSign,
  Factory,
  GraduationCap,
  Heart,
  MessageSquare,
  Share2,
  ShoppingCart,
  Target,
  TrendingUp,
  Users,
  Zap
} from "lucide-react";

const benefitIcons = {
  sales: TrendingUp,
  automation: Zap,
  growth: Target,
  insights: Users
};

const solutionIcons = [ChartColumn, Share2, MessageSquare, ShoppingCart];
const industryIcons = [Building2, GraduationCap, ShoppingCart, Factory, DollarSign, Heart];
const artworkBySolution = { sol_001: 0, sol_002: 1, sol_003: 2, sol_004: 3 };

export function getSolutionArtworkIndex(id, fallbackIndex) {
  return artworkBySolution[id] ?? fallbackIndex;
}

export function BenefitIcon({ name }) {
  const Icon = benefitIcons[name];
  return Icon ? <Icon aria-hidden="true" /> : null;
}

export function SolutionIcon({ index }) {
  const Icon = solutionIcons[index % solutionIcons.length];
  return <Icon aria-hidden="true" />;
}

export function IndustryIcon({ index }) {
  const Icon = industryIcons[index % industryIcons.length];
  return <Icon aria-hidden="true" />;
}
