import Link from "next/link";
import { CalendarDays, Link as LinkIcon, MapPin } from "lucide-react";
import { PremiumButton } from "@/components/ui/premium-button";
import { FollowButton } from "@/components/profile/follow-button";
import { MessageButton } from "@/components/messaging/message-button";
import { ReportLink } from "@/components/reporting/report-link";
import { ProfileAvatar } from "@/components/profile/profile-avatar";
import { ProfileStats } from "@/components/profile/profile-stats";
import type { SocialUserPage } from "@/lib/db/follows";
import type { PublicProfile } from "@/lib/db/profiles";
import { safeHttpUrl } from "@/lib/profile/format";

interface ProfileHeaderProps {
  profile: PublicProfile;
  posts: number;
  followers: number;
  following: number;
  isFollowing: boolean;
  initialRequested?: boolean;
  isOwner: boolean;
  viewerUsername: string | null;
  initialFollowers: SocialUserPage;
  initialFollowing: SocialUserPage;
  listLimit: number;
}

/** Compact, photo-first public profile header using only real profile data. */
export function ProfileHeader({
  profile,
  posts,
  followers,
  following,
  isFollowing,
  initialRequested = false,
  isOwner,
  viewerUsername,
  initialFollowers,
  initialFollowing,
  listLimit,
}: ProfileHeaderProps) {
  const website = safeHttpUrl(profile.website);
  const joined = new Date(profile.createdAt).toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
  });
  const loginHref = `/login?next=${encodeURIComponent(`/profile/${profile.username}`)}`;

  return (
    <section className="border-b border-border/70 pb-6">
      <div className="flex items-start gap-4 px-1 py-4 sm:gap-6">
        <ProfileAvatar
          name={profile.displayName}
          src={profile.avatarUrl}
          size="lg"
          className="size-20 sm:size-24"
        />

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <h1 className="truncate text-xl font-semibold">{profile.displayName}</h1>
            {isOwner ? (
              <PremiumButton premiumVariant="soft" size="sm" asChild>
                <Link href="/profile/edit">Edit</Link>
              </PremiumButton>
            ) : null}
          </div>
          <p className="text-sm text-muted-foreground">@{profile.username}</p>

          <div className="mt-3">
            <ProfileStats
              username={profile.username}
              posts={posts}
              followers={followers}
              following={following}
              initialFollowers={initialFollowers}
              initialFollowing={initialFollowing}
              viewerUsername={viewerUsername}
              limit={listLimit}
            />
          </div>
        </div>
      </div>

      {!isOwner ? (
        <div className="flex flex-wrap items-center gap-2 px-1 pb-3">
          <FollowButton
            targetUsername={profile.username}
            initialFollowing={isFollowing}
            initialRequested={initialRequested}
            isAuthenticated={viewerUsername !== null}
            isSelf={viewerUsername === profile.username}
            loginHref={loginHref}
          />
          <MessageButton
            username={profile.username}
            isAuthenticated={viewerUsername !== null}
            isSelf={viewerUsername === profile.username}
            loginHref={loginHref}
          />
          <ReportLink
            targetType="user"
            targetId={profile.userId}
            isAuthenticated={viewerUsername !== null}
            loginHref={loginHref}
          />
        </div>
      ) : null}

      <div className="space-y-2 px-1 text-sm">
        {profile.bio ? (
          <p className="max-w-2xl whitespace-pre-wrap leading-relaxed">{profile.bio}</p>
        ) : (
          <p className="italic text-muted-foreground">No bio yet.</p>
        )}

        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
          {profile.location ? (
            <span className="inline-flex items-center gap-1">
              <MapPin className="size-3.5" aria-hidden="true" />
              {profile.location}
            </span>
          ) : null}
          {website ? (
            <a
              href={website}
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="inline-flex items-center gap-1 rounded-sm text-primary transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring"
            >
              <LinkIcon className="size-3.5" aria-hidden="true" />
              {website.replace(/^https?:\/\//, "").replace(/\/$/, "")}
            </a>
          ) : null}
          <span className="inline-flex items-center gap-1">
            <CalendarDays className="size-3.5" aria-hidden="true" />
            Joined {joined}
          </span>
        </div>
      </div>
    </section>
  );
}
