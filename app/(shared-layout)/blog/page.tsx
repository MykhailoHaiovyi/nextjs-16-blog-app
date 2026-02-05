import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { fetchQuery } from "convex/nextjs";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";
import { api } from "@/convex/_generated/api";
import { Skeleton } from "@/components/ui/skeleton";
import { Metadata } from "next";
import { connection } from "next/server";
import { cacheLife, cacheTag } from "next/cache";

// export const dynamic = "force-static";
// export const revalidate = 30;

export const metadata: Metadata = {
  title: "Blog",
  description: "Read our latest blogs",
  category: "web development",
  authors: [{ name: "Mykhailo Haiovyi" }],
  keywords: ["blog", "web development", "programming"],
};

export default function BlogPage() {
  return (
    <div className="py-12">
      <div className="text-center pb-12">
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
          Our blog
        </h1>
        <p className="text-xl text-muted-foreground mt-4">
          Read our latest blogs
        </p>
      </div>
      <Suspense fallback={<BlogSkeleton />}>
        <LoadBlogList />
      </Suspense>
    </div>
  );
}

async function LoadBlogList() {
  "use cache";
  cacheLife("hours");
  cacheTag("blog");
  const data = await fetchQuery(api.posts.getPosts);

  const fallbackImgUrl =
    "https://images.unsplash.com/photo-1769631417306-a1da09f42b20?q=80&w=1493&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {data?.map((post) => (
        <Card key={post._id} className="pt-0">
          <div className="relative h-48 overflow-hidden">
            <Image
              src={post.imageUrl ?? fallbackImgUrl}
              alt={post.title}
              fill
              className="rounded-t-lg object-cover"
            />
          </div>
          <CardContent>
            <Link href={`/blog/${post._id}`}>
              <h2 className="text-2xl font-bold tracking-tight hover:text-primary">
                {post.title}
              </h2>
            </Link>
            <p className="text-sm text-muted-foreground line-clamp-3">
              {post.body}
            </p>
          </CardContent>
          <CardFooter>
            <Link
              className={buttonVariants({ className: "w-full" })}
              href={`/blog/${post._id}`}
            >
              Read more
            </Link>
          </CardFooter>
        </Card>
      ))}
    </div>
  );
}

function BlogSkeleton() {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {[...Array(3)].map((_, index) => (
        <div key={index} className="flex flex-col space-y-3">
          <Skeleton className="h-48 w-full rounded-xl" />
          <div className="space-y-2 flex flex-col">
            <Skeleton className="h-6 w-3/4" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-6 w-3/4" />
          </div>
        </div>
      ))}
    </div>
  );
}
