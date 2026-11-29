"use client";

import type { ReactNode } from "react";
import { Clapperboard, Grid3X3, Images } from "lucide-react";
import { EmptyState } from "@/components/shared/empty-state";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

/** Real posts from Neon; reels/tagged media stay honestly empty until available. */
export function ProfileTabs({ posts }: { posts: ReactNode }) {
  return (
    <Tabs defaultValue="posts" className="gap-4" id="posts">
      <TabsList variant="line" className="w-full justify-center rounded-none border-b border-border/70">
        <TabsTrigger value="posts">
          <Grid3X3 aria-hidden="true" />
          Posts
        </TabsTrigger>
        <TabsTrigger value="reels">
          <Clapperboard aria-hidden="true" />
          Reels
        </TabsTrigger>
        <TabsTrigger value="tagged">
          <Images aria-hidden="true" />
          Tagged
        </TabsTrigger>
      </TabsList>

      <TabsContent value="posts">{posts}</TabsContent>

      <TabsContent value="reels">
        <EmptyState
          icon={Clapperboard}
          title="No reels yet"
          description="Short video is not part of this build yet."
        />
      </TabsContent>

      <TabsContent value="tagged">
        <EmptyState
          icon={Images}
          title="No tagged media yet"
          description="When tagging arrives, photos someone shares with you will live here."
        />
      </TabsContent>
    </Tabs>
  );
}
