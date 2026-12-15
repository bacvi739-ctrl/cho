import { useState } from 'react';
import type { TankRecord } from '../data/tanks';
import { TankBlueprint } from './TankBlueprint';

interface TankMediaProps {
  tank: TankRecord;
  mode?: 'auto' | 'photo' | 'blueprint';
  compact?: boolean;
  className?: string;
}

export function TankMedia({
  tank,
  mode = 'auto',
  compact = false,
  className = ''
}: TankMediaProps) {
  const [failed, setFailed] = useState(false);

  const shouldShowPhoto =
    Boolean(tank.imageUrl) && !failed && (mode === 'auto' || mode === 'photo');

  if (!shouldShowPhoto) {
    return <TankBlueprint tank={tank} compact={compact} className={className} />;
  }

  return (
    <div className={`relative w-full h-full bg-[#E5E8E2] overflow-hidden ${className}`}>
      <img
        src={tank.imageUrl}
        alt={`Xe tăng chiến đấu chủ lực ${tank.name} của ${tank.country}`}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setFailed(true)}
        className="w-full h-full object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
      />
    </div>
  );
}
