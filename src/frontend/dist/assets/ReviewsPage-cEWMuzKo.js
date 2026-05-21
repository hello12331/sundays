import { d as createLucideIcon, J as useReviews, K as useUpdateReviewProfileImage, M as useUpdateReviewStatus, R as React, j as jsxRuntimeExports, N as CircleCheckBig, r as reactExports, Q as useAddAdminReply, T as useDeleteReview, I as CircleX } from "./index-BO44T8fc.js";
import { S as StatusBadge } from "./StatusBadge-CO9MgQsZ.js";
import { A as AlertDialog, h as AlertDialogTrigger, a as AlertDialogContent, b as AlertDialogHeader, c as AlertDialogTitle, d as AlertDialogDescription, e as AlertDialogFooter, f as AlertDialogCancel, g as AlertDialogAction } from "./alert-dialog-Ciqsd2Cx.js";
import { B as Button, S as Skeleton } from "./skeleton-CK2c2xlN.js";
import { T as Table, a as TableHeader, b as TableRow, c as TableHead, d as TableBody, e as TableCell } from "./table-C9S2PC7u.js";
import { T as Tabs, a as TabsList, b as TabsTrigger, c as TabsContent } from "./tabs-B38Hq6ju.js";
import { T as Textarea } from "./textarea-DG5InAH6.js";
import { u as useToast } from "./use-toast-CW3I0Trt.js";
import { M as MessageSquare } from "./message-square-BsBZPGFW.js";
import { T as Trash2 } from "./trash-2-BnII6gJG.js";
import "./index-BEDqZYOP.js";
import "./utils-CsKD3u3Z.js";
import "./clsx-DgYk2OaC.js";
import "./index-BwCPD_qH.js";
import "./index-DwrhSv3u.js";
import "./index-BrjqR_sy.js";
import "./index-DpfCygxi.js";
import "./index-BFAYH_1t.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ],
  ["path", { d: "M12 8v4", key: "1got3b" }],
  ["path", { d: "M12 16h.01", key: "1drbdi" }]
];
const ShieldAlert = createLucideIcon("shield-alert", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
];
const ShieldCheck = createLucideIcon("shield-check", __iconNode);
const formatDate = (ts) => new Date(Number(ts)).toLocaleDateString();
function StarRating({ rating }) {
  const r = Number(rating);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-amber-400 tracking-tighter", children: Array.from({ length: 5 }).map((_, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
    "span",
    {
      className: i < r ? "text-amber-400" : "text-slate-300 dark:text-slate-600",
      children: "★"
    },
    `star-${i}`
  )) });
}
function ReviewRow({
  review,
  onReplyToggle,
  expandedId
}) {
  const { toast } = useToast();
  const updateStatus = useUpdateReviewStatus();
  const addReply = useAddAdminReply();
  const deleteReview = useDeleteReview();
  const [replyText, setReplyText] = reactExports.useState(review.adminReply || "");
  const isExpanded = expandedId === review.id;
  const handleStatus = (status) => {
    updateStatus.mutate(
      { id: review.id, status },
      { onSuccess: () => toast({ title: `Review ${status}` }) }
    );
  };
  const handleSaveReply = () => {
    addReply.mutate(
      { id: review.id, reply: replyText },
      { onSuccess: () => toast({ title: "Reply saved" }) }
    );
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      TableRow,
      {
        className: "hover:bg-muted/40 transition-colors",
        "data-ocid": `reviews.item.${Number(review.id)}`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(TableCell, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-medium text-sm text-slate-900 dark:text-white", children: review.customerName }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground mt-0.5", children: formatDate(review.createdAt) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-sm text-muted-foreground", children: review.productName }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(StarRating, { rating: review.rating }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "max-w-[220px]", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm truncate", children: [
            review.reviewText.slice(0, 60),
            review.reviewText.length > 60 ? "…" : ""
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-1 flex-wrap", children: [
            review.isVerifiedPurchase && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              StatusBadge,
              {
                variant: "outline",
                className: "text-xs gap-1 border-green-500 text-green-600 dark:text-green-400",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "w-3 h-3" }),
                  " Verified"
                ]
              }
            ),
            review.status === "spam" && /* @__PURE__ */ jsxRuntimeExports.jsxs(StatusBadge, { variant: "destructive", className: "text-xs gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldAlert, { className: "w-3 h-3" }),
              " Spam"
            ] })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
            review.status !== "approved" && /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                size: "sm",
                variant: "ghost",
                className: "h-7 px-2 text-green-600 hover:text-green-700 hover:bg-green-50 dark:hover:bg-green-900/20",
                onClick: () => handleStatus("approved"),
                "data-ocid": `reviews.approve_button.${Number(review.id)}`,
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "w-4 h-4" })
              }
            ),
            review.status !== "rejected" && /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                size: "sm",
                variant: "ghost",
                className: "h-7 px-2 text-orange-600 hover:text-orange-700 hover:bg-orange-50 dark:hover:bg-orange-900/20",
                onClick: () => handleStatus("rejected"),
                "data-ocid": `reviews.reject_button.${Number(review.id)}`,
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { className: "w-4 h-4" })
              }
            ),
            review.status !== "spam" && /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                size: "sm",
                variant: "ghost",
                className: "h-7 px-2 text-slate-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20",
                onClick: () => handleStatus("spam"),
                title: "Mark as spam",
                "data-ocid": `reviews.spam_button.${Number(review.id)}`,
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldAlert, { className: "w-4 h-4" })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                size: "sm",
                variant: "ghost",
                className: "h-7 px-2 text-blue-600 hover:text-blue-700 hover:bg-blue-50 dark:hover:bg-blue-900/20",
                onClick: () => onReplyToggle(review.id),
                "data-ocid": `reviews.reply_button.${Number(review.id)}`,
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(MessageSquare, { className: "w-4 h-4" })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialog, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogTrigger, { asChild: true, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  size: "sm",
                  variant: "ghost",
                  className: "h-7 px-2 text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20",
                  "data-ocid": `reviews.delete_button.${Number(review.id)}`,
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-4 h-4" })
                }
              ) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogContent, { "data-ocid": "reviews.dialog", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogHeader, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogTitle, { children: "Delete Review?" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogDescription, { children: "This action cannot be undone." })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogFooter, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogCancel, { "data-ocid": "reviews.cancel_button", children: "Cancel" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    AlertDialogAction,
                    {
                      className: "bg-red-600 hover:bg-red-700",
                      onClick: () => deleteReview.mutate(review.id, {
                        onSuccess: () => toast({ title: "Review deleted" })
                      }),
                      "data-ocid": "reviews.confirm_button",
                      children: "Delete"
                    }
                  )
                ] })
              ] })
            ] })
          ] }) })
        ]
      }
    ),
    isExpanded && /* @__PURE__ */ jsxRuntimeExports.jsx(TableRow, { className: "bg-blue-50/50 dark:bg-blue-900/10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { colSpan: 6, className: "py-3 px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-medium text-muted-foreground uppercase tracking-wide", children: "Admin Reply" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Textarea,
        {
          value: replyText,
          onChange: (e) => setReplyText(e.target.value),
          placeholder: "Write a reply to this review…",
          rows: 3,
          className: "text-sm",
          "data-ocid": `reviews.reply_textarea.${Number(review.id)}`
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            size: "sm",
            onClick: handleSaveReply,
            disabled: addReply.isPending,
            className: "bg-[#3B5BDB] hover:bg-[#3451c7] text-white",
            "data-ocid": `reviews.save_reply_button.${Number(review.id)}`,
            children: addReply.isPending ? "Saving…" : "Save Reply"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            size: "sm",
            variant: "ghost",
            onClick: () => onReplyToggle(review.id),
            children: "Cancel"
          }
        )
      ] })
    ] }) }) })
  ] });
}
function ReviewTable({ reviews }) {
  const [expandedId, setExpandedId] = reactExports.useState(null);
  const toggleReply = (id) => setExpandedId((prev) => prev === id ? null : id);
  if (reviews.length === 0) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "text-center py-16 text-muted-foreground",
        "data-ocid": "reviews.empty_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(MessageSquare, { className: "w-10 h-10 mx-auto mb-3 opacity-30" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm", children: "No reviews in this category" })
        ]
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-xl border border-white/20 dark:border-slate-700/50 overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Table, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(TableHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(TableRow, { className: "bg-muted/30", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "Customer" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "Product" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "Rating" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "Review" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "Badges" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "Actions" })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(TableBody, { children: reviews.map((r) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      ReviewRow,
      {
        review: r,
        onReplyToggle: toggleReply,
        expandedId
      },
      r.id.toString()
    )) })
  ] }) });
}
function ReviewSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: Array.from({ length: 5 }).map((_, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-14 w-full rounded-lg" }, `skeleton-${i}`)) });
}
function ReviewsPage() {
  const { data: reviews = [], isLoading } = useReviews();
  const updateReviewProfileImage = useUpdateReviewProfileImage();
  const updateStatus = useUpdateReviewStatus();
  const [approveProfileImage, setApproveProfileImage] = React.useState({});
  const handleApproveWithImage = (reviewId) => {
    updateStatus.mutate({ id: reviewId, status: "approved" });
    const key = reviewId.toString();
    if (approveProfileImage[key]) {
      updateReviewProfileImage.mutate({
        id: reviewId,
        imageUrl: approveProfileImage[key]
      });
    }
  };
  const pending = reviews.filter((r) => r.status === "pending");
  const approved = reviews.filter((r) => r.status === "approved");
  const rejected = reviews.filter(
    (r) => r.status === "rejected" || r.status === "spam"
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", "data-ocid": "reviews.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold text-slate-900 dark:text-white", children: "Reviews" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-0.5", children: "Moderate customer reviews and respond" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(StatusBadge, { variant: "outline", className: "gap-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-2 h-2 rounded-full bg-amber-400 inline-block" }),
          pending.length,
          " Pending"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(StatusBadge, { variant: "outline", className: "gap-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-2 h-2 rounded-full bg-green-500 inline-block" }),
          approved.length,
          " Approved"
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "backdrop-blur-md bg-white/80 dark:bg-slate-800/80 border border-white/20 dark:border-slate-700/50 shadow-lg rounded-xl p-6", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(ReviewSkeleton, {}) : /* @__PURE__ */ jsxRuntimeExports.jsxs(Tabs, { defaultValue: "pending", "data-ocid": "reviews.tab", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsList, { className: "mb-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsTrigger, { value: "pending", "data-ocid": "reviews.pending_tab", children: [
          "Pending",
          pending.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-1.5 bg-amber-400 text-white text-xs rounded-full px-1.5 py-0.5", children: pending.length })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsTrigger, { value: "approved", "data-ocid": "reviews.approved_tab", children: [
          "Approved (",
          approved.length,
          ")"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsTrigger, { value: "rejected", "data-ocid": "reviews.rejected_tab", children: [
          "Rejected (",
          rejected.length,
          ")"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "pending", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: pending.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "text-center py-16 text-muted-foreground",
          "data-ocid": "reviews.pending.empty_state",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(MessageSquare, { className: "w-10 h-10 mx-auto mb-3 opacity-30" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm", children: "No pending reviews" })
          ]
        }
      ) : pending.map((r) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "rounded-xl border border-white/20 dark:border-slate-700/50 p-4 space-y-3",
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-sm", children: r.customerName }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                r.productName,
                " · ",
                formatDate(r.createdAt)
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm mt-1", children: r.reviewText })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2 shrink-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  size: "sm",
                  className: "bg-green-600 hover:bg-green-700 text-white",
                  onClick: () => handleApproveWithImage(r.id),
                  "data-ocid": `reviews.approve_button.${Number(r.id)}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "w-3 h-3 mr-1" }),
                    " Approve"
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  type: "url",
                  placeholder: "Profile image URL (optional)",
                  className: "text-xs border border-input rounded px-2 py-1 bg-background text-foreground w-48",
                  value: approveProfileImage[r.id.toString()] ?? "",
                  onChange: (e) => setApproveProfileImage((prev) => ({
                    ...prev,
                    [r.id.toString()]: e.target.value
                  })),
                  "data-ocid": `reviews.profile_image_input.${Number(r.id)}`
                }
              )
            ] })
          ] })
        },
        r.id.toString()
      )) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "approved", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-xl border border-white/20 dark:border-slate-700/50 overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "bg-muted/30 text-left", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2 font-medium", children: "Customer" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2 font-medium", children: "Product" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2 font-medium", children: "Rating" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2 font-medium", children: "Review" })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: approved.map((r) => {
          var _a;
          return /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "tr",
            {
              className: "border-t border-border hover:bg-muted/20",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                  ((_a = r.images) == null ? void 0 : _a[0]) ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "img",
                    {
                      src: r.images[0],
                      alt: r.customerName,
                      className: "w-8 h-8 rounded-full object-cover border border-border"
                    }
                  ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-full bg-muted flex items-center justify-center text-xs font-bold", children: r.customerName.charAt(0).toUpperCase() }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium", children: r.customerName })
                ] }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground", children: r.productName }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(StarRating, { rating: r.rating }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 max-w-xs", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "truncate", children: r.reviewText }) })
              ]
            },
            r.id.toString()
          );
        }) })
      ] }) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "rejected", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ReviewTable, { reviews: rejected }) })
    ] }) })
  ] });
}
export {
  ReviewsPage as default
};
