"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bell,
  Clapperboard,
  Home,
  Mail,
  MoreHorizontal,
  Plus,
  Search,
  Settings,
  Shield,
  User,
} from "lucide-react";
import { Brand } from "@/components/shared/brand";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { CreatePostDialog } from "@/components/posts/create-post-dialog";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { fetchJson } from "@/lib/api/client";
import { badgeCount } from "@/lib/messaging/format";
import {
  NAV_POLL_MS,
  REALTIME_REFRESH_EVENT,
} from "@/lib/messaging/constants";
import type { UnreadCounts } from "@/lib/messaging/types";
import { useUserRealtime } from "@/lib/realtime/client";
import { cn } from "@/lib/utils";

interface SocialNavProps {
  userId: string | null;
  username: string | null;
  initialCounts: UnreadCounts;
  isAdmin: boolean;
}

/** Five-destination social navigation with preserved unread and realtime state. */
export function SocialNav({
  userId,
  username,
  initialCounts,
  isAdmin,
}: SocialNavProps) {
  const pathname = usePathname();
  const [counts, setCounts] = useState<UnreadCounts>(initialCounts);
  const profileHref = username
    ? `/profile/${encodeURIComponent(username)}`
    : "/login?next=%2Fposts";
  const loginHref = "/login?next=%2Fposts";

  const refresh = useCallback(async () => {
    if (!userId || document.hidden) return;
    try {
      setCounts(await fetchJson<UnreadCounts>("/api/unread"));
    } catch {
      // Badges are advisory; the next poll or navigation retries quietly.
    }
  }, [userId]);

  useUserRealtime(userId);

  useEffect(() => {
    const timer = window.setInterval(() => void refresh(), NAV_POLL_MS);
    const onSignal = () => void refresh();
    const onVisible = () => {
      if (!document.hidden) void refresh();
    };

    window.addEventListener(REALTIME_REFRESH_EVENT, onSignal);
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener(REALTIME_REFRESH_EVENT, onSignal);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, [refresh]);

  const primary = [
    { href: "/posts", label: "Home", icon: Home, match: ["/posts", "/post/"] },
    { href: "/search", label: "Search", icon: Search, match: ["/search", "/explore"] },
    { href: "/reels", label: "Reels", icon: Clapperboard, match: ["/reels"] },
    { href: profileHref, label: "Profile", icon: User, match: ["/profile"] },
  ] as const;

  const isActive = (match: readonly string[]) =>
    match.some((prefix) => pathname === prefix || pathname.startsWith(prefix));

  const createButton = (mobile: boolean) => (
    <button
      type="button"
      aria-label="Create post"
      className={cn(
        "flex items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-accent hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring",
        mobile
          ? "relative min-h-12 w-full flex-col gap-1 text-[10px]"
          : "h-10 w-10",
      )}
    >
      <span
        className={cn(
          "flex items-center justify-center rounded-md border border-border",
          mobile ? "size-7" : "size-5",
        )}
      >
        <Plus className={mobile ? "size-4" : "size-3"} aria-hidden="true" />
      </span>
      {mobile ? <span>Create</span> : null}
    </button>
  );

  return (
    <>
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-56 flex-col border-r border-border/70 bg-background md:flex">
        <Link
          href="/posts"
          className="flex h-14 items-center px-5 focus-visible:outline-2 focus-visible:outline-ring"
          aria-label="Luma home"
        >
          <Brand />
        </Link>

        <nav aria-label="Primary navigation" className="flex flex-1 flex-col gap-1 px-3 py-3">
          {primary.slice(0, 2).map((item) => (
            <SidebarLink
              key={item.label}
              href={item.href}
              label={item.label}
              icon={item.icon}
              active={isActive(item.match)}
            />
          ))}
          {userId ? (
            <CreatePostDialog trigger={createButton(false)} />
          ) : (
            <SidebarLink href={loginHref} label="Create" icon={Plus} active={false} />
          )}
          <SidebarLink
            href="/reels"
            label="Reels"
            icon={Clapperboard}
            active={isActive(["/reels"])}
          />
          <SidebarLink
            href={profileHref}
            label="Profile"
            icon={User}
            active={isActive(["/profile"])}
          />
          <div className="mt-4 border-t border-border/70 pt-3">
            <SidebarLink
              href="/messages"
              label="Messages"
              icon={Mail}
              active={isActive(["/messages"])}
              count={userId ? counts.messages : 0}
            />
            <SidebarLink
              href="/notifications"
              label="Notifications"
              icon={Bell}
              active={isActive(["/notifications"])}
              count={userId ? counts.notifications : 0}
            />
          </div>
        </nav>

        <div className="border-t border-border/70 px-3 py-3 text-sm">
          <SidebarLink
            href="/settings"
            label="Settings"
            icon={Settings}
            active={isActive(["/settings"])}
          />
          <SidebarLink href="/explore" label="Explore" icon={Search} active={isActive(["/explore"])} />
          <SidebarLink href="/appeals" label="Appeals" icon={Shield} active={isActive(["/appeals"])} />
          {isAdmin ? (
            <SidebarLink href="/admin" label="Admin" icon={Shield} active={isActive(["/admin"])} />
          ) : null}
          <div className="flex items-center justify-between px-3 py-2">
            <span className="text-xs text-muted-foreground">Theme</span>
            <ThemeToggle />
          </div>
        </div>
      </aside>

      <div className="absolute top-0 right-4 flex h-14 items-center gap-1 md:hidden">
        <HeaderIconLink
          href="/messages"
          label="Messages"
          icon={Mail}
          count={userId ? counts.messages : 0}
        />
        <HeaderIconLink
          href="/notifications"
          label="Notifications"
          icon={Bell}
          count={userId ? counts.notifications : 0}
        />
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              type="button"
              aria-label="More options"
              className="flex size-9 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring"
            >
              <MoreHorizontal className="size-5" aria-hidden="true" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem asChild>
              <Link href="/explore">Explore</Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link href="/stories/create">Add story</Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link href="/settings">Settings</Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link href="/appeals">Appeals</Link>
            </DropdownMenuItem>
            {isAdmin ? (
              <DropdownMenuItem asChild>
                <Link href="/admin">Admin</Link>
              </DropdownMenuItem>
            ) : null}
            <DropdownMenuSeparator />
            <div className="flex items-center justify-between gap-4 px-2 py-1">
              <span className="text-sm text-muted-foreground">Theme</span>
              <ThemeToggle />
            </div>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <nav
        aria-label="Primary navigation"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-border/70 bg-background/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden"
      >
        <div className="mx-auto flex h-14 max-w-md items-stretch justify-around px-1">
          {primary.slice(0, 2).map((item) => (
            <BottomLink
              key={item.label}
              href={item.href}
              label={item.label}
              icon={item.icon}
              active={isActive(item.match)}
            />
          ))}
          {userId ? (
            <CreatePostDialog trigger={createButton(true)} />
          ) : (
            <BottomLink href={loginHref} label="Create" icon={Plus} active={false} />
          )}
          <BottomLink
            href="/reels"
            label="Reels"
            icon={Clapperboard}
            active={isActive(["/reels"])}
          />
          <BottomLink
            href={profileHref}
            label="Profile"
            icon={User}
            active={isActive(["/profile"])}
          />
        </div>
      </nav>
    </>
  );
}

function SidebarLink({
  href,
  label,
  icon: Icon,
  active,
  count = 0,
}: {
  href: string;
  label: string;
  icon: typeof Home;
  active: boolean;
  count?: number;
}) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      aria-label={count > 0 ? `${label}, ${count} unread` : label}
      className={cn(
        "flex min-h-10 items-center gap-3 rounded-lg px-3 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-ring",
        active
          ? "bg-accent font-medium text-foreground"
          : "text-muted-foreground hover:bg-accent/60 hover:text-foreground",
      )}
    >
      <Icon className="size-[18px]" aria-hidden="true" />
      <span className="flex-1">{label}</span>
      {count > 0 ? (
        <Badge variant="destructive" className="size-4 px-0 text-[10px]" aria-hidden="true">
          {badgeCount(count)}
        </Badge>
      ) : null}
    </Link>
  );
}

function BottomLink({
  href,
  label,
  icon: Icon,
  active,
}: {
  href: string;
  label: string;
  icon: typeof Home;
  active: boolean;
}) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "relative flex min-h-12 flex-1 flex-col items-center justify-center gap-1 text-[10px] transition-colors focus-visible:outline-2 focus-visible:outline-ring",
        active ? "text-foreground" : "text-muted-foreground",
      )}
    >
      <Icon className="size-[21px]" aria-hidden="true" />
      <span>{label}</span>
      {active ? (
        <span className="absolute bottom-0 left-1/2 h-0.5 w-8 -translate-x-1/2 rounded-full bg-primary" />
      ) : null}
    </Link>
  );
}

function HeaderIconLink({
  href,
  label,
  icon: Icon,
  count = 0,
}: {
  href: string;
  label: string;
  icon: typeof Home;
  count?: number;
}) {
  const labelWithCount = count > 0 ? `${label}, ${count} unread` : label;

  return (
    <Link
      href={href}
      aria-label={labelWithCount}
      className="relative flex size-9 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring"
    >
      <Icon className="size-5" aria-hidden="true" />
      {count > 0 ? (
        <Badge
          variant="destructive"
          className="absolute top-1 right-1 size-4 px-0 text-[10px]"
          aria-hidden="true"
        >
          {badgeCount(count)}
        </Badge>
      ) : null}
    </Link>
  );
}
