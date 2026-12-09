import { type IconComponent } from 'enjaz-force-ui/icon';

export type OnboardingRewardAction = {
  label: string;
  Icon?: IconComponent;
  creditsReward: number;
  isRewardPerItem?: boolean;
  onClick: () => void;
};
