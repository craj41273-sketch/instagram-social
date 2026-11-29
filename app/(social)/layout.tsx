import type { ReactNode } from "react";
import Link from "next/link";
import { Brand } from "@/components/shared/brand";
import { PageContainer } from "@/components/layout/page-container";
import { SocialNav } from "@/components/messaging/social-nav";
import { getStaffContext, isAdmin as isStaffAdmin } from "@/lib/admin/authorization";
import { getApiProfile } from "@/lib/api/identity";
import { getUnreadCounts } from "@/lib/db/messaging";
import { logServerError } from "@/lib/logging";
import type { UnreadCounts } from "@/lib/messaging/types";

/** Responsive social shell: compact mobile header/bottom bar, desktop sidebar. */
export default async function SocialLayout({ children }: { children: ReactNode }) {
  const current = await getApiProfile("social.layout.identity");
  let isAdmin = false;
  try {
    isAdmin = isStaffAdmin(await getStaffContext());
  } catch (error) {
    logServerError("social.layout.staff", error);
  }
  let unread: UnreadCounts = { messages: 0, notifications: 0 };
  if (current) {
    try {
      unread = await getUnreadCounts(current.user.id);
    } catch (error) {
      logServerError("social.layout.unread", error);
    }
  }

  return (
    <div className="min-h-svh md:pl-56">
      <header className="sticky top-0 z-30 border-b border-border/70 bg-background/95 backdrop-blur md:static md:h-0 md:border-0">
        <PageContainer className="flex h-14 items-center justify-between md:hidden">
          <Link
            href="/posts"
            className="rounded-lg focus-visible:outline-2 focus-visible:outline-ring"
            aria-label="Luma home"
          >
            <Brand />
          </Link>
        </PageContainer>
        <SocialNav
          userId={current?.user.id ?? null}
          username={current?.user.username ?? null}
          initialCounts={unread}
          isAdmin={isAdmin}
        />
      </header>
      <main className="min-h-[calc(100svh-3.5rem)] py-6 pb-[calc(5.5rem+env(safe-area-inset-bottom))] md:min-h-svh md:py-8 md:pb-10">
        {children}
      </main>
    </div>
  );
}
