import {
  ShieldCheck,
  FlaskConical,
  Cpu,
  FileCheck2,
  PackageCheck,
  BookOpenText,
  TableProperties,
} from 'lucide-react';
import type { CategoryIconKey } from '../data/servicesData';

interface ServiceIcon3DProps {
  iconKey: CategoryIconKey;
  tone?: 'light' | 'dark';
}

const ICONS = {
  validation: FlaskConical,
  csv: Cpu,
  qms: ShieldCheck,
  regulatory: FileCheck2,
  artwork: PackageCheck,
  documentation: BookOpenText,
  digital: TableProperties,
} as const;

export default function ServiceIcon3D({ iconKey, tone = 'light' }: ServiceIcon3DProps) {
  const Icon = ICONS[iconKey];

  const shellClass =
    tone === 'dark'
      ? 'bg-gradient-to-br from-[#0E2E52] to-[#06172D] border-[#55C8B4]/30 text-[#55C8B4]'
      : 'bg-gradient-to-br from-[#FFFFFF] to-[#EDF4F6] border-[#06172D]/10 text-[#117F75]';

  return (
    <div className="pv-tilt-scene inline-block">
      <div
        className={`pv-tilt-card relative flex h-12 w-12 items-center justify-center rounded-xl border shadow-sm ${shellClass}`}
        aria-hidden="true"
      >
        <div
          className="pointer-events-none absolute -right-1 -top-1 h-3 w-3 rounded-tr-lg border-r border-t border-[#C9AD70]/70"
        />
        <Icon className="h-5 w-5" strokeWidth={1.75} />
      </div>
    </div>
  );
}
