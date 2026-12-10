import { initialActivity, rewardsProfile } from "@/constant/rewards";
import type { PointsActivity } from "@/constant/rewards";
import { createContext, useCallback, useContext, useMemo, useState } from "react";
import type { ReactNode } from "react";

type RewardsValue = {
  available: number;
  activity: PointsActivity[];
  redeem: (points: number, title: string) => void;
};

const RewardsContext = createContext<RewardsValue | null>(null);

export function RewardsProvider({ children }: { children: ReactNode }) {
  const [available, setAvailable] = useState(rewardsProfile.available);
  const [activity, setActivity] = useState(initialActivity);

  const redeem = useCallback((points: number, title: string) => {
    setAvailable((current) => current - points);
    setActivity((current) => [
      { id: `r${Date.now()}`, title, date: new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }), points: -points, status: "Redeemed" },
      ...current,
    ]);
  }, []);

  const value = useMemo(() => ({ available, activity, redeem }), [available, activity, redeem]);
  return <RewardsContext.Provider value={value}>{children}</RewardsContext.Provider>;
}

export function useRewards() {
  const value = useContext(RewardsContext);
  if (!value) throw new Error("useRewards must be used inside RewardsProvider");
  return value;
}

export const formatPoints = (value: number) => Math.abs(value).toLocaleString("en-US");
export const pointsToDollars = (value: number) => (value / rewardsProfile.pointsPerDollar).toFixed(2);
