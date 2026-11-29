import type { Metadata } from "next";
import Link from "next/link";
import { Search } from "lucide-react";
import { PageContainer } from "@/components/layout/page-container";
import { InboxView } from "@/components/messaging/inbox-view";
import { ErrorState } from "@/components/shared/error-state";
import { PremiumButton } from "@/components/ui/premium-button";
import { requireProfile } from "@/lib/auth/dal";
import { listInbox } from "@/lib/db/messaging";
import { logServerError } from "@/lib/logging";
import { INBOX_PAGE_SIZE } from "@/lib/messaging/constants";
import { inboxPageQuerySchema } from "@/lib/validations/messaging";

export const metadata: Metadata = {
  title: "Messages",
  description: "One-to-one conversations with people on Luma.",
};

export default async function MessagesPage() {
  const current = await requireProfile();
  const parsed = inboxPageQuerySchema.safeParse({});
  const query = parsed.success ? parsed.data : { limit: INBOX_PAGE_SIZE };

  let page;
  let failed = false;
  try {
    page = await listInbox(current.user.id, query);
  } catch (error) {
    logServerError("messages.inbox.load", error);
    failed = true;
  }

  return (
    <PageContainer className="max-w-2xl space-y-4">
      <div className="flex items-center justify-between gap-3 py-2">
        <h1 className="text-base font-semibold">Messages</h1>
        <PremiumButton premiumVariant="ghost" size="sm" asChild>
          <Link href="/search">
            <Search className="size-4" aria-hidden="true" />
            Find people
          </Link>
        </PremiumButton>
      </div>

      {failed || !page ? (
        <ErrorState
          title="Messages could not load"
          description="Your inbox is temporarily unavailable. Please try again in a moment."
        />
      ) : (
        <InboxView initialPage={page} limit={query.limit} />
      )}
    </PageContainer>
  );
}
