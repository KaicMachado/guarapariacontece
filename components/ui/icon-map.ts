import {
  Calendar,
  Eye,
  FileCheck,
  Handshake,
  HeartHandshake,
  Instagram,
  MessageCircle,
  Radio,
  Scale,
  ShieldCheck,
  Store,
  Target,
  TrendingUp,
  Users,
  Zap,
  type LucideIcon,
} from "lucide-react";
import type { IconName } from "@/data/content";

/**
 * Mapa nome → componente de ícone.
 * Permite que /data/content.ts referencie ícones por string (serializável,
 * pronto para vir de um CMS depois) sem importar React na camada de dados.
 */
export const iconMap: Record<IconName, LucideIcon> = {
  messageCircle: MessageCircle,
  users: Users,
  heartHandshake: HeartHandshake,
  instagram: Instagram,
  shieldCheck: ShieldCheck,
  eye: Eye,
  scale: Scale,
  handshake: Handshake,
  fileCheck: FileCheck,
  trendingUp: TrendingUp,
  zap: Zap,
  store: Store,
  calendar: Calendar,
  radio: Radio,
  target: Target,
};
