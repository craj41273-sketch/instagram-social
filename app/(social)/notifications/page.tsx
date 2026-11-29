import type { Metadata } from "next";
import Link from "next/link";
import { PageContainer } from "@/components/layout/page-container";
import { NotificationCenter } from "@/components/notifications/notification-center";
import { ErrorState } from "@/components/shared/error-state";
import { PremiumButton } from "@/components/ui/premium-button";
import { requireProfile } from "@/lib/auth/dal";
import { listNotifications } from "@/lib/db/notifications";
import { logServerError } from "@/lib/logging";
import { NOTIFICATION_PAGE_SIZE } from "@/lib/messaging/constants";
import { notificationPageQuerySchema } from "@/lib/validations/notifications";

export const metadata: Metadata = {
  title: "Notifications",
  description: "Real activity from people you follow and conversations you share.",
};

export default async function NotificationsPage() {
  const current = await requireProfile();
  const parsed = notificationPageQuerySchema.safeParse({});
  const query = parsed.success ? parsed.data : { limit: NOTIFICATION_PAGE_SIZE };

  let page;
  let failed = false;
  try {
    page = await listNotifications(current.user.id, query);
  } catch (error) {
    logServerError("notifications.page.load", error);
    failed = true;
  }

  return (
    <PageContainer className="max-w-2xl space-y-4">
      <h1 className="py-2 text-base font-semibold">Notifications</h1>

      {failed || !page ? (
        <ErrorState
          title="Notifications could not load"
          description="Your activity is temporarily unavailable. Please try again in a moment."
          action={
            <PremiumButton premiumVariant="outline" asChild>
              <Link href="/posts">Back to feed</Link>
            </PremiumButton>
          }
        />
      ) : (
        <NotificationCenter initialPage={page} limit={query.limit} />
      )}
    </PageContainer>
  );
}
