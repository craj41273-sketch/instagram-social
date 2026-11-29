import type { Metadata } from "next";
import { PageContainer } from "@/components/layout/page-container";
import { SearchExperience } from "@/components/discovery/search-experience";
import { getCurrentProfile } from "@/lib/auth/dal";
import { logServerError } from "@/lib/logging";

export const metadata: Metadata = {
  title: "Search",
  description: "Find Luma people and posts by username, display name, or caption.",
};

export default async function SearchRoute() {
  const initialQuery = "";

  let viewer = null;
  try {
    viewer = await getCurrentProfile();
  } catch (error) {
    logServerError("search.page.viewer", error);
  }

  return (
    <PageContainer className="max-w-3xl space-y-5">
      <header>
        <h1 className="text-base font-semibold">Search</h1>
      </header>
      <SearchExperience
        initialQuery={initialQuery}
        isAuthenticated={Boolean(viewer)}
        viewerUsername={viewer?.user.username ?? null}
      />
    </PageContainer>
  );
}
