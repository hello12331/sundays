import type { Review } from "@/backend";
import StatusBadge from "@/components/ui/StatusBadge";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import {
  useAddAdminReply,
  useDeleteReview,
  useReviews,
  useUpdateReviewProfileImage,
  useUpdateReviewStatus,
} from "@/hooks/useBackend";
import {
  CheckCircle,
  MessageSquare,
  ShieldAlert,
  ShieldCheck,
  Trash2,
  XCircle,
} from "lucide-react";
import React, { useState } from "react";

const formatDate = (ts: bigint) => new Date(Number(ts)).toLocaleDateString();

function StarRating({ rating }: { rating: bigint }) {
  const r = Number(rating);
  return (
    <span className="text-amber-400 tracking-tighter">
      {Array.from({ length: 5 }).map((_, i) => (
        <span
          key={`star-${i}`}
          className={
            i < r ? "text-amber-400" : "text-slate-300 dark:text-slate-600"
          }
        >
          ★
        </span>
      ))}
    </span>
  );
}

function ReviewRow({
  review,
  onReplyToggle,
  expandedId,
}: {
  review: Review;
  onReplyToggle: (id: bigint) => void;
  expandedId: bigint | null;
}) {
  const { toast } = useToast();
  const updateStatus = useUpdateReviewStatus();
  const addReply = useAddAdminReply();
  const deleteReview = useDeleteReview();
  const [replyText, setReplyText] = useState(review.adminReply || "");
  const isExpanded = expandedId === review.id;

  const handleStatus = (status: string) => {
    updateStatus.mutate(
      { id: review.id, status },
      { onSuccess: () => toast({ title: `Review ${status}` }) },
    );
  };

  const handleSaveReply = () => {
    addReply.mutate(
      { id: review.id, reply: replyText },
      { onSuccess: () => toast({ title: "Reply saved" }) },
    );
  };

  return (
    <>
      <TableRow
        className="hover:bg-muted/40 transition-colors"
        data-ocid={`reviews.item.${Number(review.id)}`}
      >
        <TableCell>
          <div className="font-medium text-sm text-slate-900 dark:text-white">
            {review.customerName}
          </div>
          <div className="text-xs text-muted-foreground mt-0.5">
            {formatDate(review.createdAt)}
          </div>
        </TableCell>
        <TableCell className="text-sm text-muted-foreground">
          {review.productName}
        </TableCell>
        <TableCell>
          <StarRating rating={review.rating} />
        </TableCell>
        <TableCell className="max-w-[220px]">
          <p className="text-sm truncate">
            {review.reviewText.slice(0, 60)}
            {review.reviewText.length > 60 ? "…" : ""}
          </p>
        </TableCell>
        <TableCell>
          <div className="flex gap-1 flex-wrap">
            {review.isVerifiedPurchase && (
              <StatusBadge
                variant="outline"
                className="text-xs gap-1 border-green-500 text-green-600 dark:text-green-400"
              >
                <ShieldCheck className="w-3 h-3" /> Verified
              </StatusBadge>
            )}
            {review.status === "spam" && (
              <StatusBadge variant="destructive" className="text-xs gap-1">
                <ShieldAlert className="w-3 h-3" /> Spam
              </StatusBadge>
            )}
          </div>
        </TableCell>
        <TableCell>
          <div className="flex items-center gap-1">
            {review.status !== "approved" && (
              <Button
                size="sm"
                variant="ghost"
                className="h-7 px-2 text-green-600 hover:text-green-700 hover:bg-green-50 dark:hover:bg-green-900/20"
                onClick={() => handleStatus("approved")}
                data-ocid={`reviews.approve_button.${Number(review.id)}`}
              >
                <CheckCircle className="w-4 h-4" />
              </Button>
            )}
            {review.status !== "rejected" && (
              <Button
                size="sm"
                variant="ghost"
                className="h-7 px-2 text-orange-600 hover:text-orange-700 hover:bg-orange-50 dark:hover:bg-orange-900/20"
                onClick={() => handleStatus("rejected")}
                data-ocid={`reviews.reject_button.${Number(review.id)}`}
              >
                <XCircle className="w-4 h-4" />
              </Button>
            )}
            {review.status !== "spam" && (
              <Button
                size="sm"
                variant="ghost"
                className="h-7 px-2 text-slate-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20"
                onClick={() => handleStatus("spam")}
                title="Mark as spam"
                data-ocid={`reviews.spam_button.${Number(review.id)}`}
              >
                <ShieldAlert className="w-4 h-4" />
              </Button>
            )}
            <Button
              size="sm"
              variant="ghost"
              className="h-7 px-2 text-blue-600 hover:text-blue-700 hover:bg-blue-50 dark:hover:bg-blue-900/20"
              onClick={() => onReplyToggle(review.id)}
              data-ocid={`reviews.reply_button.${Number(review.id)}`}
            >
              <MessageSquare className="w-4 h-4" />
            </Button>
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button
                  size="sm"
                  variant="ghost"
                  className="h-7 px-2 text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20"
                  data-ocid={`reviews.delete_button.${Number(review.id)}`}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent data-ocid="reviews.dialog">
                <AlertDialogHeader>
                  <AlertDialogTitle>Delete Review?</AlertDialogTitle>
                  <AlertDialogDescription>
                    This action cannot be undone.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel data-ocid="reviews.cancel_button">
                    Cancel
                  </AlertDialogCancel>
                  <AlertDialogAction
                    className="bg-red-600 hover:bg-red-700"
                    onClick={() =>
                      deleteReview.mutate(review.id, {
                        onSuccess: () => toast({ title: "Review deleted" }),
                      })
                    }
                    data-ocid="reviews.confirm_button"
                  >
                    Delete
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        </TableCell>
      </TableRow>
      {isExpanded && (
        <TableRow className="bg-blue-50/50 dark:bg-blue-900/10">
          <TableCell colSpan={6} className="py-3 px-4">
            <div className="space-y-2">
              <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                Admin Reply
              </p>
              <Textarea
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                placeholder="Write a reply to this review…"
                rows={3}
                className="text-sm"
                data-ocid={`reviews.reply_textarea.${Number(review.id)}`}
              />
              <div className="flex gap-2">
                <Button
                  size="sm"
                  onClick={handleSaveReply}
                  disabled={addReply.isPending}
                  className="bg-[#3B5BDB] hover:bg-[#3451c7] text-white"
                  data-ocid={`reviews.save_reply_button.${Number(review.id)}`}
                >
                  {addReply.isPending ? "Saving…" : "Save Reply"}
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => onReplyToggle(review.id)}
                >
                  Cancel
                </Button>
              </div>
            </div>
          </TableCell>
        </TableRow>
      )}
    </>
  );
}

function ReviewTable({ reviews }: { reviews: Review[] }) {
  const [expandedId, setExpandedId] = useState<bigint | null>(null);
  const toggleReply = (id: bigint) =>
    setExpandedId((prev) => (prev === id ? null : id));

  if (reviews.length === 0) {
    return (
      <div
        className="text-center py-16 text-muted-foreground"
        data-ocid="reviews.empty_state"
      >
        <MessageSquare className="w-10 h-10 mx-auto mb-3 opacity-30" />
        <p className="text-sm">No reviews in this category</p>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-white/20 dark:border-slate-700/50 overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="bg-muted/30">
            <TableHead>Customer</TableHead>
            <TableHead>Product</TableHead>
            <TableHead>Rating</TableHead>
            <TableHead>Review</TableHead>
            <TableHead>Badges</TableHead>
            <TableHead>Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {reviews.map((r) => (
            <ReviewRow
              key={r.id.toString()}
              review={r}
              onReplyToggle={toggleReply}
              expandedId={expandedId}
            />
          ))}
        </TableBody>
      </Table>
    </div>
  );
}

function ReviewSkeleton() {
  return (
    <div className="space-y-2">
      {Array.from({ length: 5 }).map((_, i) => (
        <Skeleton key={`skeleton-${i}`} className="h-14 w-full rounded-lg" />
      ))}
    </div>
  );
}

export default function ReviewsPage() {
  const { data: reviews = [], isLoading } = useReviews();
  const updateReviewProfileImage = useUpdateReviewProfileImage();
  const updateStatus = useUpdateReviewStatus();
  const [approveProfileImage, setApproveProfileImage] = React.useState<
    Record<string, string>
  >({});

  const handleApproveWithImage = (reviewId: bigint) => {
    updateStatus.mutate({ id: reviewId, status: "approved" });
    const key = reviewId.toString();
    if (approveProfileImage[key]) {
      updateReviewProfileImage.mutate({
        id: reviewId,
        imageUrl: approveProfileImage[key],
      });
    }
  };

  const pending = reviews.filter((r) => r.status === "pending");
  const approved = reviews.filter((r) => r.status === "approved");
  const rejected = reviews.filter(
    (r) => r.status === "rejected" || r.status === "spam",
  );

  return (
    <div className="space-y-6" data-ocid="reviews.page">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            Reviews
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Moderate customer reviews and respond
          </p>
        </div>
        <div className="flex gap-2">
          <StatusBadge variant="outline" className="gap-1">
            <span className="w-2 h-2 rounded-full bg-amber-400 inline-block" />
            {pending.length} Pending
          </StatusBadge>
          <StatusBadge variant="outline" className="gap-1">
            <span className="w-2 h-2 rounded-full bg-green-500 inline-block" />
            {approved.length} Approved
          </StatusBadge>
        </div>
      </div>

      <div className="backdrop-blur-md bg-white/80 dark:bg-slate-800/80 border border-white/20 dark:border-slate-700/50 shadow-lg rounded-xl p-6">
        {isLoading ? (
          <ReviewSkeleton />
        ) : (
          <Tabs defaultValue="pending" data-ocid="reviews.tab">
            <TabsList className="mb-4">
              <TabsTrigger value="pending" data-ocid="reviews.pending_tab">
                Pending
                {pending.length > 0 && (
                  <span className="ml-1.5 bg-amber-400 text-white text-xs rounded-full px-1.5 py-0.5">
                    {pending.length}
                  </span>
                )}
              </TabsTrigger>
              <TabsTrigger value="approved" data-ocid="reviews.approved_tab">
                Approved ({approved.length})
              </TabsTrigger>
              <TabsTrigger value="rejected" data-ocid="reviews.rejected_tab">
                Rejected ({rejected.length})
              </TabsTrigger>
            </TabsList>
            <TabsContent value="pending">
              <div className="space-y-2">
                {pending.length === 0 ? (
                  <div
                    className="text-center py-16 text-muted-foreground"
                    data-ocid="reviews.pending.empty_state"
                  >
                    <MessageSquare className="w-10 h-10 mx-auto mb-3 opacity-30" />
                    <p className="text-sm">No pending reviews</p>
                  </div>
                ) : (
                  pending.map((r) => (
                    <div
                      key={r.id.toString()}
                      className="rounded-xl border border-white/20 dark:border-slate-700/50 p-4 space-y-3"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <p className="font-medium text-sm">
                            {r.customerName}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {r.productName} · {formatDate(r.createdAt)}
                          </p>
                          <p className="text-sm mt-1">{r.reviewText}</p>
                        </div>
                        <div className="flex flex-col gap-2 shrink-0">
                          <Button
                            size="sm"
                            className="bg-green-600 hover:bg-green-700 text-white"
                            onClick={() => handleApproveWithImage(r.id)}
                            data-ocid={`reviews.approve_button.${Number(r.id)}`}
                          >
                            <CheckCircle className="w-3 h-3 mr-1" /> Approve
                          </Button>
                          <input
                            type="url"
                            placeholder="Profile image URL (optional)"
                            className="text-xs border border-input rounded px-2 py-1 bg-background text-foreground w-48"
                            value={approveProfileImage[r.id.toString()] ?? ""}
                            onChange={(e) =>
                              setApproveProfileImage((prev) => ({
                                ...prev,
                                [r.id.toString()]: e.target.value,
                              }))
                            }
                            data-ocid={`reviews.profile_image_input.${Number(r.id)}`}
                          />
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </TabsContent>
            <TabsContent value="approved">
              <div className="rounded-xl border border-white/20 dark:border-slate-700/50 overflow-hidden">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-muted/30 text-left">
                      <th className="px-4 py-2 font-medium">Customer</th>
                      <th className="px-4 py-2 font-medium">Product</th>
                      <th className="px-4 py-2 font-medium">Rating</th>
                      <th className="px-4 py-2 font-medium">Review</th>
                    </tr>
                  </thead>
                  <tbody>
                    {approved.map((r) => (
                      <tr
                        key={r.id.toString()}
                        className="border-t border-border hover:bg-muted/20"
                      >
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            {r.images?.[0] ? (
                              <img
                                src={r.images[0]}
                                alt={r.customerName}
                                className="w-8 h-8 rounded-full object-cover border border-border"
                              />
                            ) : (
                              <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-xs font-bold">
                                {r.customerName.charAt(0).toUpperCase()}
                              </div>
                            )}
                            <span className="font-medium">
                              {r.customerName}
                            </span>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-muted-foreground">
                          {r.productName}
                        </td>
                        <td className="px-4 py-3">
                          <StarRating rating={r.rating} />
                        </td>
                        <td className="px-4 py-3 max-w-xs">
                          <p className="truncate">{r.reviewText}</p>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </TabsContent>
            <TabsContent value="rejected">
              <ReviewTable reviews={rejected} />
            </TabsContent>
          </Tabs>
        )}
      </div>
    </div>
  );
}
