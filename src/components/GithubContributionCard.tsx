import { lazy, Suspense, useEffect, useState } from "react";
import type { CSSProperties } from "react";

import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";

const GitHubCalendar = lazy(() =>
  import("react-github-calendar").then((module) => ({
    default: module.GitHubCalendar,
  })),
);

interface GithubContributionCardProps {
  username: string;
  url: string;
  label: string;
  style: CSSProperties;
}

const calendarTheme = {
  light: ["#ebedf0", "#9be9a8", "#40c463", "#30a14e", "#216e39"],
  dark: ["#252b33", "#153d2b", "#1d5b3a", "#27814b", "#35a663"],
};

export default function GithubContributionCard({
  username,
  url,
  label,
  style,
}: GithubContributionCardProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [hasOpened, setHasOpened] = useState(false);
  const [colorScheme, setColorScheme] = useState<"light" | "dark">("light");

  // Keep the calendar mounted during the closing animation
  const handleOpenChange = (open: boolean) => {
    setIsOpen(open);

    if (open) {
      setHasOpened(true);
    }
  };

  // Detect application theme
  useEffect(() => {
    const updateTheme = () => {
      const isDark =
        document.documentElement.dataset.theme === "dark" ||
        document.documentElement.classList.contains("dark") ||
        document.body.dataset.theme === "dark" ||
        document.body.classList.contains("dark");

      setColorScheme(isDark ? "dark" : "light");
    };

    updateTheme();

    const observer = new MutationObserver(updateTheme);

    const config = {
      attributes: true,
      attributeFilter: ["data-theme", "class"],
    };

    observer.observe(document.documentElement, config);
    observer.observe(document.body, config);

    return () => observer.disconnect();
  }, []);

  return (
    <HoverCard
      open={isOpen}
      onOpenChange={handleOpenChange}
      openDelay={200}
      closeDelay={150}
    >
      <HoverCardTrigger asChild>
        <a
          className="chip chip-brand"
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          style={style}
        >
          {label}
        </a>
      </HoverCardTrigger>

      <HoverCardContent
        align="start"
        side="top"
        sideOffset={10}
        className="github-hover-card"
      >
        {hasOpened && (
          <Suspense
            fallback={
              <div className="github-calendar-loading">
                Loading contributions...
              </div>
            }
          >
            <GitHubCalendar
              username={username}
              colorScheme={colorScheme}
              theme={calendarTheme}
              blockSize={11}
              blockMargin={4}
              fontSize={11}
              showTotalCount={true}
              showColorLegend={false}
              transformData={(contributions) => {
                const cutoff = new Date();
                cutoff.setMonth(cutoff.getMonth() - 6);

                const startDate = cutoff.toISOString().slice(0, 10);

                return contributions.filter((item) => item.date >= startDate);
              }}
            />
          </Suspense>
        )}
      </HoverCardContent>
    </HoverCard>
  );
}
