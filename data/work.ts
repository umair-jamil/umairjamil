export type WorkItem = {
  title: string;
  description: string;
  // Add a live URL here to make the link icon navigate to it.
  // Leave empty to show a disabled icon.
  href?: string;
};

export const work: WorkItem[] = [
  {
    title: "WayToDo",
    description:
      "AI task management app with communities, WEB3 & Agentic Payments.",
    href: "https://waytodo.app",
  },
  {
    title: "Period Tracker",
    description:
      "Mobile app to track periods, ovulation and fertility with AI predictions.",
    href: "https://play.google.com/store/apps/details?id=com.period.tracker.ovulation",
  },
];
