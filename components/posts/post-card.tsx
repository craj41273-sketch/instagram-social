import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { ProfileAvatar } from "@/components/profile/profile-avatar";
import { LikeButton } from "@/components/posts/like-button";
import { MediaViewer } from "@/components/posts/media-viewer";
import { PostActions } from "@/components/posts/post-actions";
import { PostCaption } from "@/components/posts/post-caption";
import type { PublicPost } from "@/lib/db/posts";
import { formatPostTimestamp } from "@/lib/posts/format";

interface PostCardProps {
  post: PublicPost;
  viewerUserId: string | null;
  redirectAfterDelete?: string;
  detail?: boolean;
}

/** One real database-backed post with ordered media and owner-only controls. */
export function PostCard({
  post,
  viewerUserId,
  redirectAfterDelete,
  detail = false,
}: PostCardProps) {
  const isOwner = viewerUserId === post.author.userId;
  const edited =
    new Date(post.updatedAt).getTime() - new Date(post.createdAt).getTime() > 1_000;

  return (
    <article className="border-b border-border/70 py-4 sm:py-5">
      <header className="flex items-center gap-3 px-4 pb-3">
        <Link
          href={`/profile/${post.author.username}`}
          className="rounded-full focus-visible:outline-2 focus-visible:outline-ring"
          aria-label={`View @${post.author.username}'s profile`}
        >
          <ProfileAvatar
            name={post.author.displayName}
            src={post.author.avatarUrl}
            size="sm"
          />
        </Link>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-medium">
            <Link
              href={`/profile/${post.author.username}`}
              className="hover:text-primary focus-visible:outline-2 focus-visible:outline-ring"
            >
              {post.author.displayName}
            </Link>
          </p>
          <p className="truncate text-xs text-muted-foreground">
            <Link href={`/profile/${post.author.username}`} className="hover:text-foreground">
              @{post.author.username}
            </Link>
            {" · "}
            <Link href={`/post/${post.id}`} className="hover:text-foreground">
              {formatPostTimestamp(post.createdAt)}
            </Link>
            {edited ? <span> · edited</span> : null}
          </p>
        </div>
        {viewerUserId ? (
          <PostActions
            postId={post.id}
            caption={post.caption}
            isOwner={isOwner}
            redirectAfterDelete={redirectAfterDelete}
          />
        ) : null}
      </header>

      <MediaViewer
        key={post.id}
        media={post.media}
        label={`Post by @${post.author.username}`}
      />

      <div className="px-4 pt-3">
        {post.caption ? (
          <div className="text-sm">
            <PostCaption caption={post.caption} />
          </div>
        ) : null}

        <div className="mt-3 flex items-center gap-1">
          <LikeButton
            postId={post.id}
            initialLiked={post.likedByViewer}
            initialLikeCount={post.likeCount}
            isAuthenticated={Boolean(viewerUserId)}
            loginHref={`/login?next=${encodeURIComponent(`/post/${post.id}`)}`}
          />
          <Link
            href={`/post/${post.id}#comments`}
            aria-label={`View ${post.commentCount} comments`}
            className="inline-flex items-center gap-2 rounded-md p-2 text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring"
          >
            <MessageCircle className="size-5" aria-hidden="true" />
            <span>{post.commentCount}</span>
          </Link>
          {!detail ? (
            <Link
              href={`/post/${post.id}`}
              className="ml-auto text-xs text-muted-foreground hover:text-primary focus-visible:outline-2 focus-visible:outline-ring"
            >
              View post
            </Link>
          ) : null}
        </div>

        {!detail && post.commentPreviews.length > 0 ? (
          <div className="mt-1 space-y-0.5 text-xs text-muted-foreground">
            {post.commentPreviews.map((preview) => (
              <p key={preview.id} className="truncate">
                <span className="font-medium text-foreground">@{preview.username}</span>{" "}
                {preview.content}
              </p>
            ))}
          </div>
        ) : null}

        {detail ? (
          <p className="mt-2 text-[11px] text-muted-foreground">
            {post.media.length} image{post.media.length === 1 ? "" : "s"} · published in UTC
          </p>
        ) : null}
      </div>
    </article>
  );
}
