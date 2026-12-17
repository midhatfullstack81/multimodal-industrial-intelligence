export type NavItem = {
  label: string;
  href: string;
  enabled: boolean;
};

export const navItems: NavItem[] = [
  { label: "Overview", href: "/", enabled: true },
  { label: "Image Inspection", href: "/image", enabled: false },
  { label: "Video Inspection", href: "/video", enabled: false },
  { label: "Live Monitoring", href: "/monitoring", enabled: false },
  { label: "AI Copilot", href: "/copilot", enabled: false },
  { label: "Agent Activity", href: "/agents", enabled: false },
  { label: "Reports", href: "/reports", enabled: false },
];
