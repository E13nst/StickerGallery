import { Trophy, Users } from 'lucide-react';
import CurrencyDisplay from './CurrencyDisplay';

interface TournamentBannerProps {
  currentStars: number;
  targetStars: number;
  timeRemaining?: string;
}

const TournamentBanner = ({ currentStars, targetStars, timeRemaining = "2 days left" }: TournamentBannerProps) => {
  const progressPercentage = Math.min((currentStars / targetStars) * 100, 100);

  return (
    <div className="mx-4 my-4 p-4 rounded-xl bg-gradient-to-r from-telegram-blue-light to-accent-light border border-border">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-lg bg-primary/10">
            <Trophy className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground">Tournament Starting</h3>
            <p className="text-sm text-muted-foreground">{timeRemaining}</p>
          </div>
        </div>
        <div className="flex items-center gap-1 text-xs text-muted-foreground">
          <Users className="w-3 h-3" />
          <span>1.2K joined</span>
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Progress to start</span>
          <CurrencyDisplay type="stars" amount={targetStars} size="sm" />
        </div>
        
        <div className="relative">
          <div 
            className="tournament-progress"
            style={{ '--progress': `${progressPercentage}%` } as React.CSSProperties}
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-xs font-medium text-foreground/80">
              {Math.round(progressPercentage)}%
            </span>
          </div>
        </div>
        
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>{currentStars.toLocaleString()} Stars collected</span>
          <span>{(targetStars - currentStars).toLocaleString()} more needed</span>
        </div>
      </div>
    </div>
  );
};

export default TournamentBanner;