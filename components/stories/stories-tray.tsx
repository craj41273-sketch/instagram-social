import Link from "next/link";
import { Plus } from "lucide-react";
import { ProfileAvatar } from "@/components/profile/profile-avatar";
import type { StoryGroup } from "@/lib/stories/types";
import { cn } from "@/lib/utils";

interface StoriesTrayProps {
  groups: StoryGroup[];
}

function ringClass(group: StoryGroup | undefined): string {
  if (group?.isOwn || group?.unseen) return "ring-2 ring-primary";
  return "ring-1 ring-border";
}

/** Horizontal, real-data story tray for the feed. */
export function StoriesTray({ groups }: StoriesTrayProps) {
  const own = groups.find((group) => group.isOwn);
  const others = groups.filter((group) => !group.isOwn);

  return (
    <section id="stories" aria-labelledby="stories-tray-heading" className="border-b border-border/70">
      <h2 id="stories-tray-heading" className="sr-only">
        Stories
      </h2>
      <div
        className="flex snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain py-3"
        role="list"
      >
        <div role="listitem" className="shrink-0 snap-start">
          <Link
            href={own ? `/stories/${own.userId}` : "/stories/create"}
            className="flex w-16 flex-col items-center gap-1.5 rounded-lg p-1 text-center focus-visible:outline-2 focus-visible:outline-ring"
          >
            <span className={cn("rounded-full p-0.5", ringClass(own))}>
              <span className="relative block rounded-full bg-background p-0.5">
                <ProfileAvatar
                  name={own?.displayName ?? "Your story"}
                  src={own?.avatarUrl ?? null}
                  size="sm"
                  className="size-14"
                />
                {!own ? (
                  <span className="absolute right-0 bottom-0 flex size-5 items-center justify-center rounded-full bg-primary text-primary-foreground ring-2 ring-background">
                    <Plus className="size-3" aria-hidden="true" />
                  </span>
                ) : null}
              </span>
            </span>
            <span className="w-full truncate text-[11px] text-muted-foreground">
              {own ? "Your story" : "Add story"}
            </span>
          </Link>
        </div>

        {others.map((group) => (
          <div key={group.userId} role="listitem" className="shrink-0 snap-start">
            <Link
              href={`/stories/${group.userId}`}
              className="flex w-16 flex-col items-center gap-1.5 rounded-lg p-1 text-center focus-visible:outline-2 focus-visible:outline-ring"
            >
              <span className={cn("rounded-full p-0.5", ringClass(group))}>
                <span className="block rounded-full bg-background p-0.5">
                  <ProfileAvatar
                    name={group.displayName}
                    src={group.avatarUrl}
                    size="sm"
                    className="size-14"
                  />
                </span>
              </span>
              <span className="w-full truncate text-[11px] text-muted-foreground">
                {group.displayName}
              </span>
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
