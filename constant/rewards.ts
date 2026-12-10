export type ActivityStatus = "Pending" | "Confirmed" | "Redeemed";

export type PointsActivity = {
  id: string;
  title: string;
  date: string;
  detail?: string;
  points: number;
  status: ActivityStatus;
};

export const rewardsProfile = {
  memberSince: "Mar 2024",
  tier: "Gold",
  nextTier: "Platinum",
  available: 12480,
  pending: 650,
  expiring: 1200,
  expiryDate: "31 Dec",
  lifetimeEarned: 38200,
  redeemed: 25070,
  qualifying: 7800,
  qualifyingTarget: 10000,
  reviewEnds: "31 Dec 2026",
  periodStart: "01 Jan 2026",
  validUntil: "31 Mar 2027",
  updatedAt: "09:14",
  pointsPerDollar: 100,
  earnRate: 1.25,
  cashbackAvailable: 42.1,
  cashbackPending: 12.5,
  cashbackTotal: 86.4,
  referralCode: "VIJAY500",
  referralLink: "egift.app/r/VIJAY500",
};

export const initialActivity: PointsActivity[] = [
  { id: "a1", title: "Purchase · Order EG-20261128-0131", date: "28 Nov 2026", detail: "Awaiting order confirmation", points: 650, status: "Pending" },
  { id: "a2", title: "Redeemed at checkout · EG-20261124-0118", date: "24 Nov 2026", points: -1000, status: "Redeemed" },
  { id: "a3", title: "Referral reward · Mere Tuilagi", date: "22 Nov 2026", points: 500, status: "Confirmed" },
  { id: "a4", title: "Bula Weekend double points", date: "16 Nov 2026", points: 320, status: "Confirmed" },
  { id: "a5", title: "Purchase · Order EG-20261108-0097", date: "08 Nov 2026", points: 410, status: "Confirmed" },
];

export const earnSteps = [
  { icon: "bag-handle-outline", title: "1. Buy or refer", text: "Pay for gift cards, or invite a friend who joins and buys.", background: "#dff1fa", color: "#17536c" },
  { icon: "time-outline", title: "2. Points pending", text: "Shown as pending while the order or referral is confirmed.", background: "#fde8dc", color: "#b4400f" },
  { icon: "checkmark", title: "3. Points confirmed", text: "Added to your available balance, usually within 48 hours.", background: "#e1f3e6", color: "#246b3d" },
  { icon: "pricetag-outline", title: "4. Redeem at checkout", text: "Use 100 pts = FJ$ 1.00 off your next gift cards.", background: "#fff0c2", color: "#805500" },
] as const;

export type EarnCategory = "Purchases" | "Bonus offers" | "Referrals";

export const earnOffers = [
  { id: "purchase", category: "Purchases" as EarnCategory, kind: "GIFT CARD PURCHASE", badge: "", initials: "eG", colors: ["#103e58", "#0a2d44"] as const, title: "Earn on every gift card you buy", subtitle: "All eGift shops · Always on", rate: "1.25 pts per FJ$ 1", example: "312 pts on FJ$ 250", note: "Earned on the amount you pay after any points discount. Cancelled or refunded orders don't earn points.", action: "Shop gift cards", route: "/shops" },
  { id: "bonus", category: "Bonus offers" as EarnCategory, kind: "BONUS OFFER", badge: "Bonus", initials: "IC", colors: ["#d9552d", "#b0301a"] as const, title: "3× points on Island Café gift cards", subtitle: "Island Café · 01 – 15 Dec 2026", rate: "3.75 pts per FJ$ 1", example: "187 pts on FJ$ 50", note: "Minimum FJ$ 25 per order. Bonus points are added once per customer during the offer.", action: "Buy Island Café cards", route: "/shops" },
  { id: "referral", category: "Referrals" as EarnCategory, kind: "REFERRAL", badge: "", initials: "RF", colors: ["#1b8aa6", "#0b6178"] as const, title: "Invite a friend, earn 500 points", subtitle: "eGift · Ongoing", rate: "500 pts per friend", example: "500 pts", note: "Your friend joins with your code and completes a first purchase of FJ$ 20 or more.", action: "Refer a friend", route: "/rewards/referrals" },
];

export type Tier = "Silver" | "Gold" | "Platinum";

export const tierTable = [
  { label: "Qualifying pts", Silver: "0", Gold: "5,000", Platinum: "10,000" },
  { label: "Points per FJ$ 1", Silver: "1", Gold: "1.25", Platinum: "1.5" },
  { label: "Cashback", Silver: "—", Gold: "1%", Platinum: "2%" },
  { label: "Early offers", Silver: "—", Gold: "24 hrs", Platinum: "48 hrs" },
  { label: "Support", Silver: "Standard", Gold: "Priority", Platinum: "Dedicated" },
];

export const goldBenefits = ["1.25 points for every FJ$ 1 you pay", "1% cashback on every order", "Early access to offers (24 hours)", "Priority customer support"];
export const platinumBenefits = ["1.5 points for every FJ$ 1 you pay", "2% cashback on every order", "Birthday bonus of 1,000 points"];

export type ReferralStatus = "Reward earned" | "Reward pending" | "Joined" | "Invited";

export const referrals = [
  { id: "mere", name: "Mere Tuilagi", initials: "MT", color: "#1b8aa6", status: "Reward earned" as ReferralStatus, text: "+500 pts · Qualified 22 Nov 2026", action: "View" },
  { id: "rajesh", name: "Rajesh Kumar", initials: "RK", color: "#a63669", status: "Reward pending" as ReferralStatus, text: "First purchase 01 Dec · confirming", action: "View" },
  { id: "litia", name: "Litia Vula", initials: "LV", color: "#a47718", status: "Joined" as ReferralStatus, text: "Joined 26 Nov · no purchase yet", action: "" },
  { id: "tomasi", name: "Tomasi Bale", initials: "TB", color: "#8a9aa8", status: "Invited" as ReferralStatus, text: "Invited by SMS 29 Nov", action: "Resend" },
];

export const referralSteps = [
  { icon: "paper-plane-outline", label: "Invite sent", background: "#dff1fa", color: "#17536c" },
  { icon: "person-add-outline", label: "Friend joins", background: "#ede7fc", color: "#6339a0" },
  { icon: "bag-handle-outline", label: "First purchase FJ$ 20+", background: "#fde8dc", color: "#b4400f" },
  { icon: "ribbon-outline", label: "500 pts credited", background: "#fff0c2", color: "#805500" },
] as const;

export const referralTimeline = [
  { title: "Invitation sent", text: "15 Nov 2026 · by SMS" },
  { title: "Mere joined eGift", text: "18 Nov 2026 · used code VIJAY500" },
  { title: "First purchase completed", text: "20 Nov 2026 · Island Café FJ$ 50.00" },
  { title: "Reward confirmed", text: "22 Nov 2026 · +500 pts added" },
];

export type CashbackStatus = "Pending" | "Credited" | "Confirmed" | "Reversed";

export const cashbackEntries = [
  { id: "c1", shop: "Island Café", initials: "IC", color: "#c4401f", order: "EG-20261128-0131", amount: 2.75, status: "Pending" as CashbackStatus, paid: 275, date: "28 Nov 2026", ref: "7712" },
  { id: "c2", shop: "Coral Coast Spa", initials: "CC", color: "#1b8aa6", order: "EG-20261124-0118", amount: 1.5, status: "Credited" as CashbackStatus, paid: 150, date: "24 Nov 2026", ref: "6620" },
  { id: "c3", shop: "Reef Fashion", initials: "RF", color: "#2f7a4a", order: "EG-20261119-0104", amount: 0.75, status: "Confirmed" as CashbackStatus, paid: 75, date: "19 Nov 2026", ref: "6188" },
  { id: "c4", shop: "Bula Mart", initials: "BM", color: "#2a5ba8", order: "EG-20261110-0099", amount: -1.2, status: "Reversed" as CashbackStatus, paid: 120, date: "10 Nov 2026", ref: "5904", note: "refunded" },
];

export const rewardNotifications = [
  { icon: "ribbon-outline", title: "Tier upgraded", text: "Congratulations! Your membership tier has been upgraded to Platinum.", background: "#fff0c2", color: "#805500" },
  { icon: "time-outline", title: "Points expiring soon", text: "You have 1,200 reward points expiring on 31 Dec 2026. Redeem eligible points before they expire.", background: "#fde8dc", color: "#b4400f" },
  { icon: "checkmark", title: "Points confirmed", text: "650 reward points from order EG-20261128-0131 are now available.", background: "#e1f3e6", color: "#246b3d" },
] as const;
