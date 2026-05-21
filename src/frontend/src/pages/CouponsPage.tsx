import type { Coupon, CouponInput } from "@/backend";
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
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Switch } from "@/components/ui/switch";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useToast } from "@/hooks/use-toast";
import {
  useCoupons,
  useCreateCoupon,
  useDeleteCoupon,
  useToggleCoupon,
  useUpdateCoupon,
} from "@/hooks/useBackend";
import { Pencil, Plus, Tag, Trash2 } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";

const COUPON_TYPES = [
  { value: "flat", label: "Flat Discount" },
  { value: "percentage", label: "Percentage Discount" },
  { value: "freeshipping", label: "Free Shipping" },
  { value: "product", label: "Product Coupon" },
  { value: "category", label: "Category Coupon" },
  { value: "cart", label: "Cart Coupon" },
];

const COUPON_CATEGORIES = [
  { value: "standard", label: "Standard Discount" },
  { value: "delivery", label: "Free Delivery Coupon" },
  { value: "subtotal", label: "Minimum Subtotal Based" },
  { value: "pincode", label: "Pincode Specific" },
];

const CATEGORY_COLORS: Record<string, string> = {
  standard: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300",
  delivery:
    "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300",
  subtotal:
    "bg-violet-100 text-violet-700 dark:bg-violet-900/30 dark:text-violet-300",
  pincode:
    "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300",
};

const TYPE_COLORS: Record<string, string> = {
  flat: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300",
  percentage:
    "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300",
  freeshipping:
    "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300",
  product:
    "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300",
  category: "bg-pink-100 text-pink-700 dark:bg-pink-900/30 dark:text-pink-300",
  cart: "bg-cyan-100 text-cyan-700 dark:bg-cyan-900/30 dark:text-cyan-300",
};

const formatDate = (ts: bigint) => new Date(Number(ts)).toLocaleDateString();
const isExpired = (ts: bigint) => Number(ts) < Date.now();
const dateToTs = (s: string) => BigInt(new Date(s).getTime());
const tsToDate = (ts: bigint) =>
  new Date(Number(ts)).toISOString().split("T")[0];

interface FormValues {
  code: string;
  couponType: string;
  couponCategory: string;
  value: number;
  minOrderValue: number;
  maxDiscount: number;
  usageLimit: number;
  startDate: string;
  expiryDate: string;
  isActive: boolean;
  minSubtotal: number;
  pincodeList: string;
}

function CouponFormModal({
  open,
  onClose,
  editing,
}: {
  open: boolean;
  onClose: () => void;
  editing: Coupon | null;
}) {
  const { toast } = useToast();
  const createCoupon = useCreateCoupon();
  const updateCoupon = useUpdateCoupon();
  const today = new Date().toISOString().split("T")[0];

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    defaultValues: editing
      ? {
          code: editing.code,
          couponType: editing.couponType,
          couponCategory:
            (editing as typeof editing & { couponCategory?: string })
              .couponCategory ?? "standard",
          value: editing.value,
          minOrderValue: editing.minOrderValue,
          maxDiscount: editing.maxDiscount,
          usageLimit: Number(editing.usageLimit),
          startDate: tsToDate(editing.startDate),
          expiryDate: tsToDate(editing.expiryDate),
          isActive: editing.isActive,
          minSubtotal:
            (editing as typeof editing & { minSubtotal?: number })
              .minSubtotal ?? 0,
          pincodeList: (
            (editing as typeof editing & { pincodes?: string[] }).pincodes ?? []
          ).join(", "),
        }
      : {
          code: "",
          couponType: "flat",
          couponCategory: "standard",
          value: 0,
          minOrderValue: 0,
          maxDiscount: 0,
          usageLimit: 100,
          startDate: today,
          expiryDate: "",
          isActive: true,
          minSubtotal: 0,
          pincodeList: "",
        },
  });

  const couponType = watch("couponType");
  const couponCategory = watch("couponCategory");
  const isActive = watch("isActive");

  const onSubmit = (data: FormValues) => {
    const input: CouponInput = {
      code: data.code.toUpperCase(),
      couponType: data.couponType,
      value: Number(data.value),
      minOrderValue: Number(data.minOrderValue),
      maxDiscount: Number(data.maxDiscount),
      usageLimit: BigInt(data.usageLimit),
      startDate: dateToTs(data.startDate),
      expiryDate: dateToTs(data.expiryDate),
      isActive: data.isActive,
      // Extended fields (passed when backend type supports them)
      ...(data.couponCategory !== "standard" && {
        couponCategory: data.couponCategory,
      }),
      ...(data.couponCategory === "subtotal" &&
        data.minSubtotal > 0 && { minSubtotal: data.minSubtotal }),
      ...(data.couponCategory === "pincode" &&
        data.pincodeList.trim() && {
          pincodes: data.pincodeList
            .split(/[,\n]+/)
            .map((s) => s.trim())
            .filter(Boolean),
        }),
      ...(data.couponCategory === "delivery" && { freeDelivery: true }),
    } as CouponInput;
    if (editing) {
      updateCoupon.mutate(
        { id: editing.id, c: input },
        {
          onSuccess: () => {
            toast({ title: "Coupon updated" });
            onClose();
            reset();
          },
          onError: () =>
            toast({ title: "Failed to update coupon", variant: "destructive" }),
        },
      );
    } else {
      createCoupon.mutate(input, {
        onSuccess: () => {
          toast({ title: "Coupon created" });
          onClose();
          reset();
        },
        onError: () =>
          toast({ title: "Failed to create coupon", variant: "destructive" }),
      });
    }
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(o) => {
        if (!o) {
          onClose();
          reset();
        }
      }}
    >
      <DialogContent className="max-w-lg" data-ocid="coupons.dialog">
        <DialogHeader>
          <DialogTitle>{editing ? "Edit Coupon" : "Add Coupon"}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="code">Coupon Code</Label>
              <Input
                id="code"
                {...register("code", { required: true })}
                onChange={(e) => setValue("code", e.target.value.toUpperCase())}
                placeholder="SAVE20"
                className="font-mono uppercase"
                data-ocid="coupons.code_input"
              />
              {errors.code && <p className="text-xs text-red-500">Required</p>}
            </div>
            <div className="space-y-1.5">
              <Label>Type</Label>
              <Select
                value={couponType}
                onValueChange={(v) => setValue("couponType", v)}
              >
                <SelectTrigger data-ocid="coupons.type_select">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {COUPON_TYPES.map((t) => (
                    <SelectItem key={t.value} value={t.value}>
                      {t.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          {/* Coupon Category */}
          <div className="space-y-1.5">
            <Label>Coupon Category</Label>
            <Select
              value={couponCategory}
              onValueChange={(v) => setValue("couponCategory", v)}
            >
              <SelectTrigger data-ocid="coupons.category_select">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {COUPON_CATEGORIES.map((c) => (
                  <SelectItem key={c.value} value={c.value}>
                    {c.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          {/* Conditional fields */}
          {couponCategory === "delivery" && (
            <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-700/50">
              <span className="text-xs font-medium text-green-700 dark:text-green-400">
                ✓ Applies Free Delivery — delivery charge waived when this
                coupon is used at checkout
              </span>
            </div>
          )}
          {couponCategory === "subtotal" && (
            <div className="space-y-1.5">
              <Label htmlFor="minSubtotal">Minimum Subtotal (₹)</Label>
              <Input
                id="minSubtotal"
                type="number"
                min={0}
                {...register("minSubtotal")}
                placeholder="e.g. 799"
                data-ocid="coupons.min_subtotal_input"
              />
              <p className="text-xs text-muted-foreground">
                Coupon only applies when cart subtotal meets this threshold.
              </p>
            </div>
          )}
          {couponCategory === "pincode" && (
            <div className="space-y-1.5">
              <Label htmlFor="pincodeList">Applicable Pincodes</Label>
              <textarea
                id="pincodeList"
                {...register("pincodeList")}
                rows={3}
                placeholder="500032, 500049, 500072 (comma-separated)"
                className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 font-mono"
                data-ocid="coupons.pincodes_textarea"
              />
              <p className="text-xs text-muted-foreground">
                Enter comma-separated pincodes where this coupon is valid.
              </p>
            </div>
          )}
          <div className="grid grid-cols-3 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="value">
                {couponType === "percentage" ? "Discount %" : "Value (₹)"}
              </Label>
              <Input
                id="value"
                type="number"
                min={0}
                {...register("value", { required: true, min: 0 })}
                data-ocid="coupons.value_input"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="minOrderValue">Min Order (₹)</Label>
              <Input
                id="minOrderValue"
                type="number"
                min={0}
                {...register("minOrderValue")}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="maxDiscount">Max Discount (₹)</Label>
              <Input
                id="maxDiscount"
                type="number"
                min={0}
                {...register("maxDiscount")}
              />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="usageLimit">Usage Limit</Label>
              <Input
                id="usageLimit"
                type="number"
                min={1}
                {...register("usageLimit", { required: true })}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="startDate">Start Date</Label>
              <Input
                id="startDate"
                type="date"
                {...register("startDate", { required: true })}
                data-ocid="coupons.start_date_input"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="expiryDate">Expiry Date</Label>
              <Input
                id="expiryDate"
                type="date"
                {...register("expiryDate", { required: true })}
                data-ocid="coupons.expiry_date_input"
              />
              {errors.expiryDate && (
                <p className="text-xs text-red-500">Required</p>
              )}
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Switch
              checked={isActive}
              onCheckedChange={(v) => setValue("isActive", v)}
              data-ocid="coupons.active_switch"
            />
            <Label>Active</Label>
          </div>
          <DialogFooter>
            <Button
              type="button"
              variant="ghost"
              onClick={() => {
                onClose();
                reset();
              }}
              data-ocid="coupons.cancel_button"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={createCoupon.isPending || updateCoupon.isPending}
              className="bg-[#3B5BDB] hover:bg-[#3451c7] text-white"
              data-ocid="coupons.submit_button"
            >
              {editing
                ? updateCoupon.isPending
                  ? "Saving…"
                  : "Save Changes"
                : createCoupon.isPending
                  ? "Creating…"
                  : "Create Coupon"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export default function CouponsPage() {
  const { data: coupons = [], isLoading } = useCoupons();
  const deleteCoupon = useDeleteCoupon();
  const toggleCoupon = useToggleCoupon();
  const { toast } = useToast();
  const [search, setSearch] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Coupon | null>(null);

  const filtered = coupons.filter(
    (c) =>
      c.code.toLowerCase().includes(search.toLowerCase()) ||
      c.couponType.toLowerCase().includes(search.toLowerCase()),
  );

  const openAdd = () => {
    setEditing(null);
    setModalOpen(true);
  };
  const openEdit = (c: Coupon) => {
    setEditing(c);
    setModalOpen(true);
  };

  return (
    <div className="space-y-6" data-ocid="coupons.page">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            Coupons
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Manage discount codes and promotions
          </p>
        </div>
        <Button
          onClick={openAdd}
          className="bg-[#3B5BDB] hover:bg-[#3451c7] text-white gap-2"
          data-ocid="coupons.add_button"
        >
          <Plus className="w-4 h-4" /> Add Coupon
        </Button>
      </div>

      <div className="backdrop-blur-md bg-white/80 dark:bg-slate-800/80 border border-white/20 dark:border-slate-700/50 shadow-lg rounded-xl p-6">
        <div className="mb-4">
          <Input
            placeholder="Search coupons by code or type…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="max-w-sm"
            data-ocid="coupons.search_input"
          />
        </div>
        {isLoading ? (
          <div className="space-y-2">
            {Array.from({ length: 5 }).map((_, i) => (
              <Skeleton key={i} className="h-12 w-full rounded-lg" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div
            className="text-center py-16 text-muted-foreground"
            data-ocid="coupons.empty_state"
          >
            <Tag className="w-10 h-10 mx-auto mb-3 opacity-30" />
            <p className="text-sm">No coupons found</p>
          </div>
        ) : (
          <div className="rounded-xl border border-white/20 dark:border-slate-700/50 overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/30">
                  <TableHead>Code</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead className="text-right">Value</TableHead>
                  <TableHead className="text-right">Min Order</TableHead>
                  <TableHead className="text-right">Usage</TableHead>
                  <TableHead>Expiry</TableHead>
                  <TableHead>Active</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((c, idx) => {
                  const expired = isExpired(c.expiryDate);
                  return (
                    <TableRow
                      key={c.id.toString()}
                      className={`transition-colors hover:bg-muted/40 ${expired ? "opacity-50" : ""}`}
                      data-ocid={`coupons.item.${idx + 1}`}
                    >
                      <TableCell>
                        <code className="font-mono font-semibold text-sm bg-muted px-2 py-0.5 rounded">
                          {c.code}
                        </code>
                      </TableCell>
                      <TableCell>
                        <span
                          className={`text-xs px-2 py-0.5 rounded-full font-medium ${TYPE_COLORS[c.couponType] ?? "bg-muted text-muted-foreground"}`}
                        >
                          {COUPON_TYPES.find((t) => t.value === c.couponType)
                            ?.label ?? c.couponType}
                        </span>
                      </TableCell>
                      <TableCell>
                        {(() => {
                          const cat =
                            (c as typeof c & { couponCategory?: string })
                              .couponCategory ?? "standard";
                          return (
                            <span
                              className={`text-xs px-2 py-0.5 rounded-full font-medium ${CATEGORY_COLORS[cat] ?? "bg-muted text-muted-foreground"}`}
                            >
                              {COUPON_CATEGORIES.find((cc) => cc.value === cat)
                                ?.label ?? cat}
                            </span>
                          );
                        })()}
                      </TableCell>
                      <TableCell className="text-right font-medium">
                        {c.couponType === "percentage"
                          ? `${c.value}%`
                          : `₹${c.value}`}
                      </TableCell>
                      <TableCell className="text-right text-muted-foreground">
                        {c.minOrderValue > 0 ? `₹${c.minOrderValue}` : "—"}
                      </TableCell>
                      <TableCell className="text-right">
                        <span className="text-sm">{Number(c.usedCount)}</span>
                        <span className="text-muted-foreground text-xs">
                          /{Number(c.usageLimit)}
                        </span>
                      </TableCell>
                      <TableCell>
                        <span
                          className={`text-sm ${expired ? "text-red-500" : "text-muted-foreground"}`}
                        >
                          {formatDate(c.expiryDate)}
                          {expired ? " (Expired)" : ""}
                        </span>
                      </TableCell>
                      <TableCell>
                        <Switch
                          checked={c.isActive}
                          onCheckedChange={() =>
                            toggleCoupon.mutate(c.id, {
                              onSuccess: () =>
                                toast({
                                  title: `Coupon ${c.isActive ? "deactivated" : "activated"}`,
                                }),
                            })
                          }
                          data-ocid={`coupons.toggle.${idx + 1}`}
                        />
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Button
                            size="sm"
                            variant="ghost"
                            className="h-7 px-2"
                            onClick={() => openEdit(c)}
                            data-ocid={`coupons.edit_button.${idx + 1}`}
                          >
                            <Pencil className="w-3.5 h-3.5" />
                          </Button>
                          <AlertDialog>
                            <AlertDialogTrigger asChild>
                              <Button
                                size="sm"
                                variant="ghost"
                                className="h-7 px-2 text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20"
                                data-ocid={`coupons.delete_button.${idx + 1}`}
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent data-ocid="coupons.delete_dialog">
                              <AlertDialogHeader>
                                <AlertDialogTitle>
                                  Delete Coupon?
                                </AlertDialogTitle>
                                <AlertDialogDescription>
                                  Delete coupon <strong>{c.code}</strong>? This
                                  cannot be undone.
                                </AlertDialogDescription>
                              </AlertDialogHeader>
                              <AlertDialogFooter>
                                <AlertDialogCancel data-ocid="coupons.cancel_button">
                                  Cancel
                                </AlertDialogCancel>
                                <AlertDialogAction
                                  className="bg-red-600 hover:bg-red-700"
                                  onClick={() =>
                                    deleteCoupon.mutate(c.id, {
                                      onSuccess: () =>
                                        toast({ title: "Coupon deleted" }),
                                    })
                                  }
                                  data-ocid="coupons.confirm_button"
                                >
                                  Delete
                                </AlertDialogAction>
                              </AlertDialogFooter>
                            </AlertDialogContent>
                          </AlertDialog>
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
        )}
      </div>
      <CouponFormModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        editing={editing}
      />
    </div>
  );
}
