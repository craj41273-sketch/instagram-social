import type { Metadata } from "next";
import Link from "next/link";
import { Images, Search, UserPlus } from "lucide-react";
import { PageContainer } from "@/components/layout/page-container";
import { ExploreGrid } from "@/components/discovery/explore-grid";
import { TrendingStrip } from "@/components/discovery/trending-strip";
import { UserList } from "@/components/profile/user-list";
import { EmptyState } from "@/components/shared/empty-state";
import { ErrorState } from "@/components/shared/error-state";
import { PremiumButton } from "@/components/ui/premium-button";
import { Input } from "@/components/ui/input";
import { getCurrentProfile } from "@/lib/auth/dal";
import { getExploreTags, getTrendingPosts } from "@/lib/db/discovery";
import type { ExploreTag, TrendingPost } from "@/lib/discovery/types";
import { listRecentPosts, type PublicPostPage } from "@/lib/db/posts";
import { getSuggestedUsers } from "@/lib/db/users";
import { logServerError } from "@/lib/logging";
import { cn } from "@/lib/utils";
import { postFeedQuerySchema } from "@/lib/validations/post";

export const metadata: Metadata = {
  title: "Explore",
  description: "Discover real Luma photos, people, and trending posts.",
};

/** Public, photo-first discovery built from existing post and follow records. */
export default async function ExplorePage() {
  const parsedQuery = postFeedQuerySchema.safeParse({});
  const query = parsedQuery.success
    ? parsedQuery.data
    : { limit: 12, cursor: undefined, tag: undefined };

  let viewer = null;
  try {
    viewer = await getCurrentProfile();
  } catch (error) {
    logServerError("explore.page.viewer", error);
  }

  const viewerId = viewer?.user.id ?? null;

  const [feedResult, tagsResult, trendingResult, suggestionsResult] = await Promise.allSettled([
    listRecentPosts({
      limit: query.limit,
      cursor: query.cursor,
      tag: query.tag,
      viewerUserId: viewerId,
    }),
    getExploreTags(8, viewerId),
    getTrendingPosts(6, viewerId),
    viewer
      ? getSuggestedUsers(viewer.user.id, 6)
      : Promise.resolve<Awaited<ReturnType<typeof getSuggestedUsers>>>([]),
  ]);

  let page: PublicPostPage | null = null;
  let feedFailed = false;
  if (feedResult.status === "fulfilled") {
    page = feedResult.value;
  } else {
    logServerError("explore.page.feed", feedResult.reason);
    feedFailed = true;
  }

  let tags: ExploreTag[] = [];
  let tagsFailed = false;
  if (tagsResult.status === "fulfilled") {
    tags = tagsResult.value;
  } else {
    logServerError("explore.page.tags", tagsResult.reason);
    tagsFailed = true;
  }

  let trending: TrendingPost[] = [];
  let trendingFailed = false;
  if (trendingResult.status === "fulfilled") {
    trending = trendingResult.value;
  } else {
    logServerError("explore.page.trending", trendingResult.reason);
    trendingFailed = true;
  }

  let suggestions: Awaited<ReturnType<typeof getSuggestedUsers>> = [];
  let suggestionsFailed = false;
  if (suggestionsResult.status === "fulfilled") {
    suggestions = suggestionsResult.value;
  } else {
    logServerError("explore.page.suggestions", suggestionsResult.reason);
    suggestionsFailed = true;
  }

  const tagLinkClass = (active: boolean) =>
    cn(
      "shrink-0 rounded-md px-2.5 py-1 text-xs transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
      active
        ? "bg-primary text-primary-foreground"
        : "text-muted-foreground hover:bg-accent hover:text-foreground",
    );

  return (
    <PageContainer className="max-w-6xl space-y-6">
      <header className="space-y-3">
        <h1 className="sr-only">Explore</h1>
        <form action="/search" method="get" className="flex gap-2">
          <div className="relative min-w-0 flex-1">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <Input
              name="q"
              type="search"
              minLength={2}
              maxLength={50}
              required
              placeholder="Search people or captions"
              aria-label="Search people or captions"
              className="pl-9"
            />
          </div>
          <PremiumButton premiumVariant="soft" size="sm" type="submit">
            Search
          </PremiumButton>
        </form>

        <section aria-label="Categories">
          {tagsFailed ? (
            <ErrorState
              title="Categories could not load"
              description="Hashtag metadata is temporarily unavailable. Please retry."
            />
          ) : tags.length === 0 ? (
            <EmptyState
              icon={Images}
              title="No categories available"
              description="Categories appear when members use hashtags in their captions."
            />
          ) : (
            <div className="flex gap-1 overflow-x-auto pb-1">
              <Link href="/explore" className={tagLinkClass(!query.tag)} aria-current={!query.tag ? "page" : undefined}>
                All
              </Link>
              {tags.map((item) => (
                <Link
                  key={item.tag}
                  href={`/explore?tag=${encodeURIComponent(item.tag)}`}
                  className={tagLinkClass(query.tag === item.tag)}
                  aria-current={query.tag === item.tag ? "page" : undefined}
                >
                  #{item.tag} · {item.count}
                </Link>
              ))}
            </div>
          )}
        </section>
      </header>

      <section aria-labelledby="explore-grid-heading" className="space-y-3">
        <h2 id="explore-grid-heading" className="text-sm font-semibold">
          {query.tag ? `Photos tagged #${query.tag}` : "Discover"}
        </h2>
        {feedFailed ? (
          <ErrorState
            title="Photos could not load"
            description="The explore feed is temporarily unavailable. Please try again."
            action={
              <PremiumButton premiumVariant="outline" asChild>
                <Link href="/explore">Retry</Link>
              </PremiumButton>
            }
          />
        ) : page ? (
          <ExploreGrid page={page} tag={query.tag} />
        ) : null}
      </section>

      <section aria-labelledby="trending-heading" className="space-y-3">
        <h2 id="trending-heading" className="text-sm font-semibold">
          Trending
        </h2>
        <TrendingStrip items={trending} failed={trendingFailed} />
      </section>

      <section aria-labelledby="discover-people-heading" className="space-y-3">
        <h2 id="discover-people-heading" className="text-sm font-semibold">
          People to follow
        </h2>
        {!viewer ? (
          <EmptyState
            icon={UserPlus}
            title="Sign in to discover people"
            description="Suggestions depend on your confirmed identity and follow state."
            action={
              <PremiumButton premiumVariant="soft" asChild>
                <Link href="/login?next=%2Fexplore">Sign in</Link>
              </PremiumButton>
            }
          />
        ) : suggestionsFailed ? (
          <ErrorState
            title="Suggestions could not load"
            description="People suggestions are temporarily unavailable. Please retry."
          />
        ) : (
          <UserList
            items={suggestions}
            viewerUsername={viewer.user.username}
            emptyTitle="No suggestions yet"
            emptyDescription="Check back once more people have joined Luma."
          />
        )}
      </section>
    </PageContainer>
  );
}
