import type { Metadata } from "next";
import Link from "next/link";
import { PageContainer } from "@/components/layout/page-container";
import { StoryCreateForm } from "@/components/stories/story-create-form";
import { PremiumButton } from "@/components/ui/premium-button";
import { requireProfile } from "@/lib/auth/dal";

export const metadata: Metadata = {
  title: "Create a story",
  description: "Publish a photo story that disappears after 24 hours.",
};

/** Authenticated story composer. Identity is never accepted from the client. */
export default async function CreateStoryPage() {
  await requireProfile();

  return (
    <PageContainer className="max-w-xl space-y-4">
      <div>
        <h1 className="py-2 text-base font-semibold">Add story</h1>
        <p className="text-sm text-muted-foreground">
          One image, optional words, visible for 24 hours.
        </p>
      </div>

      <div className="border-t border-border/70 pt-4">
        <StoryCreateForm />
      </div>

      <PremiumButton premiumVariant="ghost" size="sm" asChild>
        <Link href="/posts">Back to feed</Link>
      </PremiumButton>
    </PageContainer>
  );
}
