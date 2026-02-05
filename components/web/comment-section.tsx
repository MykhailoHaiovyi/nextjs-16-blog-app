"use client";

import { useTransition } from "react";
import { Preloaded, useMutation, usePreloadedQuery } from "convex/react";
import { useParams } from "next/navigation";
import { Loader2Icon, MessageSquareIcon } from "lucide-react";
import z from "zod";
import { toast } from "sonner";
import { Controller, useForm } from "react-hook-form";
import { Card, CardContent, CardHeader } from "../ui/card";
import { zodResolver } from "@hookform/resolvers/zod";
import { commentSchema } from "@/app/schemas/comment";
import { Id } from "@/convex/_generated/dataModel";
import { api } from "@/convex/_generated/api";
import { Field, FieldError, FieldLabel } from "../ui/field";
import { Button } from "../ui/button";
import { Textarea } from "../ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Separator } from "../ui/separator";

interface CommentSectionProps {
  preloadedComments: Preloaded<typeof api.comments.getCommentsByPostId>;
}

export function CommentSection({ preloadedComments }: CommentSectionProps) {
  const params = useParams<{ postId: Id<"posts"> }>();

  const data = usePreloadedQuery(preloadedComments);
  const [isPending, startTransition] = useTransition();

  const createComment = useMutation(api.comments.createComment);

  const form = useForm({
    resolver: zodResolver(commentSchema),
    defaultValues: {
      body: "",
      postId: params.postId,
    },
  });

  const onSubmit = async (values: z.infer<typeof commentSchema>) => {
    try {
      startTransition(async () => {
        await createComment(values);
      });

      toast.success("Comment created successfully");
      form.reset();
    } catch {
      toast.error("Failed to create comment");
    }
  };

  if (data === undefined) return <p>Loading...</p>;

  return (
    <Card>
      <CardHeader className="!flex flex-row items-center gap-2">
        <MessageSquareIcon className="size-5" />
        <h2 className="text-xl font-bold">{data.length} Comments</h2>
      </CardHeader>
      <CardContent className="space-y-8">
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <Controller
            name="body"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field>
                <FieldLabel>Write your comment</FieldLabel>
                <Textarea
                  aria-invalid={fieldState.invalid}
                  placeholder="Share your thoughts..."
                  {...field}
                />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
          <Button type="submit" className="w-full mt-4" disabled={isPending}>
            Comment
            {isPending && <Loader2Icon className="size-4 animate-spin" />}
          </Button>
        </form>
        {data && data.length > 0 && <Separator className="my-8" />}
        <section className="space-y-6">
          {data?.map((comment) => (
            <div key={comment._id} className="flex gap-4">
              <Avatar className="size-10 shrink-0">
                <AvatarImage
                  src={`https://avatar.vercel.sh/${comment.authorName}`}
                  alt={`${comment.authorName} avatar`}
                />
                <AvatarFallback>
                  {comment.authorName.slice(0, 2).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 space-y1">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-semibold">{comment.authorName}</p>
                  <p className="text-muted-foreground text-xs">
                    {new Date(comment._creationTime).toLocaleDateString(
                      "en-US",
                      {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                        hour: "numeric",
                        minute: "numeric",
                        second: "numeric",
                        hour12: false,
                      }
                    )}
                  </p>
                </div>
                <p className="text-sm text-foreground/90 whitespace-pre-wrap leading-relaxed">
                  {comment.body}
                </p>
              </div>
            </div>
          ))}
        </section>
      </CardContent>
    </Card>
  );
}
