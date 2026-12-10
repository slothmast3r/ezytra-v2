import type { ReactNode } from "react";
import type { ProjectStat, ProjectStatIcon } from "@/lib/project-meta";

const ICON_PROPS = {
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

const STAT_ICONS: Record<ProjectStatIcon, ReactNode> = {
  // Position in search: rising line
  rank: (
    <svg {...ICON_PROPS}>
      <path d="M3 17l6-6 4 4 8-8" />
      <path d="M15 7h6v6" />
    </svg>
  ),
  // Clicks: pointer
  clicks: (
    <svg {...ICON_PROPS}>
      <path d="M5 4l5.5 15 2.2-6.3L19 10.5 5 4z" />
    </svg>
  ),
  // Enquiries: envelope
  leads: (
    <svg {...ICON_PROPS}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 7l9 6 9-6" />
    </svg>
  ),
  // Impressions: eye
  impressions: (
    <svg {...ICON_PROPS}>
      <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  ),
  // Queries: magnifier
  queries: (
    <svg {...ICON_PROPS}>
      <circle cx="11" cy="11" r="7" />
      <path d="M21 21l-4.3-4.3" />
    </svg>
  ),
  // Built from scratch, nothing to compare against: sparkle
  fresh: (
    <svg {...ICON_PROPS}>
      <path d="M11 3l1.9 5.1L18 10l-5.1 1.9L11 17l-1.9-5.1L4 10l5.1-1.9L11 3z" />
      <path d="M18.5 15v4M16.5 17h4" />
    </svg>
  ),
};

/**
 * A project's headline numbers (ProjectMeta.stats), each with its icon.
 * Shared by the home page work list and the work archive cards. Renders
 * nothing when the project has no stats.
 */
export default function ProjectStats({
  stats,
  className,
}: {
  stats?: ProjectStat[];
  className?: string;
}) {
  if (!stats || stats.length === 0) return null;

  return (
    <ul className={className ? `work__stats ${className}` : "work__stats"}>
      {stats.map((s) => (
        <li key={s.label} className="work__stat">
          <span className="work__stat-icon" aria-hidden="true">
            {STAT_ICONS[s.icon] ?? STAT_ICONS.rank}
          </span>
          <span className="work__stat-value">{s.value}</span>
          <span className="work__stat-label">{s.label}</span>
        </li>
      ))}
    </ul>
  );
}
