import {
  Briefcase,
  Compass,
  Cpu,
  Globe,
  Layers,
  Package,
  ShieldCheck,
  Truck,
  Wrench,
} from "lucide-react";

export function DomainIcon({
  name,
  className = "h-6 w-6",
}: {
  name: string;
  className?: string;
}) {
  switch (name) {
    case "Package":
      return <Package className={className} />;
    case "Cpu":
      return <Cpu className={className} />;
    case "Truck":
      return <Truck className={className} />;
    case "Compass":
      return <Compass className={className} />;
    case "Wrench":
      return <Wrench className={className} />;
    case "ShieldCheck":
      return <ShieldCheck className={className} />;
    case "Globe":
      return <Globe className={className} />;
    case "Layers":
      return <Layers className={className} />;
    default:
      return <Briefcase className={className} />;
  }
}
