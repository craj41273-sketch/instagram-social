import type { Metadata } from "next";
import Link from "next/link";
import { Clapperboard } from "lucide-react";
import { PageContainer } from "@/components/layout/page-container";
import { EmptyState } from "@/components/shared/empty-state";
import { PremiumButton } from "@/components/ui/premium-button";

export const metadata: Metadata = {
  title: "Reels",
  description: "Short-form video on Luma.",
};

/** Honest destination: this build has no video model or uploads yet. */
export default function ReelsPage() {
  return (
    <PageContainer className="max-w-2xl py-10">
      <EmptyState
        icon={Clapperboard}
        title="No reels yet"
        description="Short video is not part of this build. Photos and stories are the ways to share right now."
        action={
          <div className="flex flex-wrap justify-center gap-2">
            <PremiumButton premiumVariant="soft" asChild>
              <Link href="/posts">View feed</Link>
            </PremiumButton>
            <PremiumButton premiumVariant="outline" asChild>
              <Link href="/stories/create">Add a story</Link>
            </PremiumButton>
          </div>
        }
      />
    </PageContainer>
  );
}
