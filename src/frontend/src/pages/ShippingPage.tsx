import type { Pincode, PincodeInput } from "@/backend";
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
  useCreatePincode,
  useDeletePincode,
  usePincodes,
  useTogglePincode,
  useUpdatePincode,
} from "@/hooks/useBackend";
import {
  CheckCircle2,
  Download,
  MapPin,
  Pencil,
  Plus,
  ToggleLeft,
  ToggleRight,
  Trash2,
  X,
} from "lucide-react";
import { useState } from "react";

const formatDate = (ts: bigint) =>
  new Date(Number(ts)).toLocaleDateString("en-IN");

type ZoneKey = "zone1" | "zone2" | "zone3";

const ZONE_OPTIONS: { value: ZoneKey; label: string; charge: number }[] = [
  { value: "zone1", label: "Zone 1", charge: 49 },
  { value: "zone2", label: "Zone 2", charge: 79 },
  { value: "zone3", label: "Zone 3", charge: 99 },
];

const ZONE_COLORS: Record<ZoneKey, string> = {
  zone1: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300",
  zone2:
    "bg-violet-100 text-violet-700 dark:bg-violet-900/30 dark:text-violet-300",
  zone3: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300",
};

interface FormState {
  code: string;
  area: string;
  city: string;
  isActive: boolean;
  zone: ZoneKey;
  deliveryCharge: number;
}

const emptyForm: FormState = {
  code: "",
  area: "",
  city: "",
  isActive: true,
  zone: "zone1",
  deliveryCharge: 49,
};
const DEFAULT_PINCODES: PincodeInput[] = [
  // Zone 1 — ₹49
  {
    code: "500049",
    area: "Kondapur",
    city: "Hyderabad",
    isActive: true,
    zone: "zone1",
    deliveryCharge: BigInt(49),
  },
  {
    code: "500050",
    area: "Madhapur",
    city: "Hyderabad",
    isActive: true,
    zone: "zone1",
    deliveryCharge: BigInt(49),
  },
  {
    code: "500072",
    area: "Kukatpally",
    city: "Hyderabad",
    isActive: true,
    zone: "zone1",
    deliveryCharge: BigInt(49),
  },
  {
    code: "500085",
    area: "Miyapur",
    city: "Hyderabad",
    isActive: true,
    zone: "zone1",
    deliveryCharge: BigInt(49),
  },
  {
    code: "500090",
    area: "Bachupally",
    city: "Hyderabad",
    isActive: true,
    zone: "zone1",
    deliveryCharge: BigInt(49),
  },
  // Zone 2 — ₹79
  {
    code: "500016",
    area: "Ameerpet",
    city: "Hyderabad",
    isActive: true,
    zone: "zone2",
    deliveryCharge: BigInt(79),
  },
  {
    code: "500018",
    area: "SR Nagar",
    city: "Hyderabad",
    isActive: true,
    zone: "zone2",
    deliveryCharge: BigInt(79),
  },
  {
    code: "500032",
    area: "Jubilee Hills",
    city: "Hyderabad",
    isActive: true,
    zone: "zone2",
    deliveryCharge: BigInt(79),
  },
  {
    code: "500037",
    area: "Banjara Hills",
    city: "Hyderabad",
    isActive: true,
    zone: "zone2",
    deliveryCharge: BigInt(79),
  },
  {
    code: "500038",
    area: "Somajiguda",
    city: "Hyderabad",
    isActive: true,
    zone: "zone2",
    deliveryCharge: BigInt(79),
  },
  {
    code: "500081",
    area: "Gachibowli",
    city: "Hyderabad",
    isActive: true,
    zone: "zone2",
    deliveryCharge: BigInt(79),
  },
  {
    code: "500084",
    area: "Manikonda",
    city: "Hyderabad",
    isActive: true,
    zone: "zone2",
    deliveryCharge: BigInt(79),
  },
  {
    code: "500089",
    area: "Nanakramguda",
    city: "Hyderabad",
    isActive: true,
    zone: "zone2",
    deliveryCharge: BigInt(79),
  },
  // Zone 3 — ₹99 (sample subset; admin can add remaining)
  {
    code: "500001",
    area: "Abids",
    city: "Hyderabad",
    isActive: true,
    zone: "zone3",
    deliveryCharge: BigInt(99),
  },
  {
    code: "500003",
    area: "Adikmet",
    city: "Hyderabad",
    isActive: true,
    zone: "zone3",
    deliveryCharge: BigInt(99),
  },
  {
    code: "500004",
    area: "Afzalgunj",
    city: "Hyderabad",
    isActive: true,
    zone: "zone3",
    deliveryCharge: BigInt(99),
  },
  {
    code: "500008",
    area: "Begum Bazar",
    city: "Hyderabad",
    isActive: true,
    zone: "zone3",
    deliveryCharge: BigInt(99),
  },
  {
    code: "500012",
    area: "Charminar",
    city: "Hyderabad",
    isActive: true,
    zone: "zone3",
    deliveryCharge: BigInt(99),
  },
  {
    code: "500013",
    area: "Chilkalguda",
    city: "Hyderabad",
    isActive: true,
    zone: "zone3",
    deliveryCharge: BigInt(99),
  },
  {
    code: "500020",
    area: "Himayatnagar",
    city: "Hyderabad",
    isActive: true,
    zone: "zone3",
    deliveryCharge: BigInt(99),
  },
  {
    code: "500026",
    area: "Kachiguda",
    city: "Hyderabad",
    isActive: true,
    zone: "zone3",
    deliveryCharge: BigInt(99),
  },
  {
    code: "500028",
    area: "Secunderabad",
    city: "Hyderabad",
    isActive: true,
    zone: "zone3",
    deliveryCharge: BigInt(99),
  },
  {
    code: "500029",
    area: "Marredpally",
    city: "Hyderabad",
    isActive: true,
    zone: "zone3",
    deliveryCharge: BigInt(99),
  },
  {
    code: "500033",
    area: "Mehdipatnam",
    city: "Hyderabad",
    isActive: true,
    zone: "zone3",
    deliveryCharge: BigInt(99),
  },
  {
    code: "500034",
    area: "Tolichowki",
    city: "Hyderabad",
    isActive: true,
    zone: "zone3",
    deliveryCharge: BigInt(99),
  },
  {
    code: "500036",
    area: "Nampally",
    city: "Hyderabad",
    isActive: true,
    zone: "zone3",
    deliveryCharge: BigInt(99),
  },
  {
    code: "500039",
    area: "Masab Tank",
    city: "Hyderabad",
    isActive: true,
    zone: "zone3",
    deliveryCharge: BigInt(99),
  },
  {
    code: "500044",
    area: "ECIL",
    city: "Hyderabad",
    isActive: true,
    zone: "zone3",
    deliveryCharge: BigInt(99),
  },
  {
    code: "500045",
    area: "Malkajgiri",
    city: "Hyderabad",
    isActive: true,
    zone: "zone3",
    deliveryCharge: BigInt(99),
  },
  {
    code: "500048",
    area: "Moosapet",
    city: "Hyderabad",
    isActive: true,
    zone: "zone3",
    deliveryCharge: BigInt(99),
  },
  {
    code: "500051",
    area: "Nagole",
    city: "Hyderabad",
    isActive: true,
    zone: "zone3",
    deliveryCharge: BigInt(99),
  },
  {
    code: "500055",
    area: "LB Nagar",
    city: "Hyderabad",
    isActive: true,
    zone: "zone3",
    deliveryCharge: BigInt(99),
  },
  {
    code: "500060",
    area: "AS Rao Nagar",
    city: "Hyderabad",
    isActive: true,
    zone: "zone3",
    deliveryCharge: BigInt(99),
  },
  {
    code: "500062",
    area: "Uppal",
    city: "Hyderabad",
    isActive: true,
    zone: "zone3",
    deliveryCharge: BigInt(99),
  },
  {
    code: "500068",
    area: "Vanasthalipuram",
    city: "Hyderabad",
    isActive: true,
    zone: "zone3",
    deliveryCharge: BigInt(99),
  },
  {
    code: "500070",
    area: "Saroornagar",
    city: "Hyderabad",
    isActive: true,
    zone: "zone3",
    deliveryCharge: BigInt(99),
  },
  {
    code: "500074",
    area: "Dilsukhnagar",
    city: "Hyderabad",
    isActive: true,
    zone: "zone3",
    deliveryCharge: BigInt(99),
  },
  {
    code: "500076",
    area: "Santoshnagar",
    city: "Hyderabad",
    isActive: true,
    zone: "zone3",
    deliveryCharge: BigInt(99),
  },
  {
    code: "500079",
    area: "Shamshabad",
    city: "Hyderabad",
    isActive: true,
    zone: "zone3",
    deliveryCharge: BigInt(99),
  },
  {
    code: "500080",
    area: "Rajendra Nagar",
    city: "Hyderabad",
    isActive: true,
    zone: "zone3",
    deliveryCharge: BigInt(99),
  },
  {
    code: "500082",
    area: "Patancheru",
    city: "Hyderabad",
    isActive: true,
    zone: "zone3",
    deliveryCharge: BigInt(99),
  },
  {
    code: "500086",
    area: "Kompally",
    city: "Hyderabad",
    isActive: true,
    zone: "zone3",
    deliveryCharge: BigInt(99),
  },
  {
    code: "500091",
    area: "Hafizpet",
    city: "Hyderabad",
    isActive: true,
    zone: "zone3",
    deliveryCharge: BigInt(99),
  },
  {
    code: "500092",
    area: "Nizampet",
    city: "Hyderabad",
    isActive: true,
    zone: "zone3",
    deliveryCharge: BigInt(99),
  },
  {
    code: "500093",
    area: "Quthbullapur",
    city: "Hyderabad",
    isActive: true,
    zone: "zone3",
    deliveryCharge: BigInt(99),
  },
  {
    code: "500094",
    area: "Dundigal",
    city: "Hyderabad",
    isActive: true,
    zone: "zone3",
    deliveryCharge: BigInt(99),
  },
  {
    code: "500095",
    area: "Medchal",
    city: "Hyderabad",
    isActive: true,
    zone: "zone3",
    deliveryCharge: BigInt(99),
  },
];

function StatCard({
  label,
  value,
  color,
}: {
  label: string;
  value: number;
  color: string;
}) {
  return (
    <div className="backdrop-blur-md bg-white/80 dark:bg-slate-800/80 border border-white/20 dark:border-slate-700/50 shadow-lg rounded-xl p-5">
      <p className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-1">
        {label}
      </p>
      <p className={`text-3xl font-bold ${color}`}>{value}</p>
    </div>
  );
}

export default function ShippingPage() {
  const { data: pincodes = [], isLoading, error } = usePincodes();
  const createPincode = useCreatePincode();
  const updatePincode = useUpdatePincode();
  const deletePincode = useDeletePincode();
  const togglePincode = useTogglePincode();
  const { toast } = useToast();

  const [search, setSearch] = useState("");
  const [showAddForm, setShowAddForm] = useState(false);
  const [addForm, setAddForm] = useState<FormState>(emptyForm);
  const [editingId, setEditingId] = useState<bigint | null>(null);
  const [editForm, setEditForm] = useState<FormState>(emptyForm);
  const [isSeeding, setIsSeeding] = useState(false);
  const [seedProgress, setSeedProgress] = useState(0);

  const totalCount = pincodes.length;
  const activeCount = pincodes.filter((p) => p.isActive).length;
  const inactiveCount = totalCount - activeCount;

  const filtered = pincodes.filter(
    (p) =>
      p.code.includes(search) ||
      p.area.toLowerCase().includes(search.toLowerCase()) ||
      p.city.toLowerCase().includes(search.toLowerCase()),
  );

  function handleAddSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (addForm.code.length !== 6 || !/^\d{6}$/.test(addForm.code)) {
      toast({
        title: "Pincode must be exactly 6 digits",
        variant: "destructive",
      });
      return;
    }
    const input: PincodeInput = {
      code: addForm.code,
      area: addForm.area.trim(),
      city: addForm.city.trim(),
      isActive: addForm.isActive,
      zone: addForm.zone,
      deliveryCharge: BigInt(addForm.deliveryCharge),
    };
    createPincode.mutate(input, {
      onSuccess: () => {
        toast({ title: "Pincode added successfully" });
        setShowAddForm(false);
        setAddForm(emptyForm);
      },
      onError: () =>
        toast({ title: "Failed to add pincode", variant: "destructive" }),
    });
  }

  function startEdit(p: Pincode) {
    setEditingId(p.id);
    // Infer zone from existing delivery charge stored in area meta (fallback to zone1)
    const pAny = p as typeof p & { zone?: ZoneKey; deliveryCharge?: number };
    setEditForm({
      code: p.code,
      area: p.area,
      city: p.city,
      isActive: p.isActive,
      zone: pAny.zone ?? "zone1",
      deliveryCharge: pAny.deliveryCharge ?? 49,
    });
  }

  function cancelEdit() {
    setEditingId(null);
    setEditForm(emptyForm);
  }

  function handleEditSubmit(id: bigint) {
    if (editForm.code.length !== 6 || !/^\d{6}$/.test(editForm.code)) {
      toast({
        title: "Pincode must be exactly 6 digits",
        variant: "destructive",
      });
      return;
    }
    const input: PincodeInput = {
      code: editForm.code,
      area: editForm.area.trim(),
      city: editForm.city.trim(),
      isActive: editForm.isActive,
      zone: editForm.zone,
      deliveryCharge: BigInt(editForm.deliveryCharge),
    };
    updatePincode.mutate(
      { id, input },
      {
        onSuccess: () => {
          toast({ title: "Pincode updated" });
          cancelEdit();
        },
        onError: () =>
          toast({ title: "Failed to update pincode", variant: "destructive" }),
      },
    );
  }

  function handleToggle(p: Pincode) {
    togglePincode.mutate(
      { id: p.id, isActive: !p.isActive },
      {
        onSuccess: () =>
          toast({ title: p.isActive ? "Pincode disabled" : "Pincode enabled" }),
        onError: () =>
          toast({ title: "Failed to toggle pincode", variant: "destructive" }),
      },
    );
  }

  function handleDelete(id: bigint) {
    deletePincode.mutate(id, {
      onSuccess: () => toast({ title: "Pincode deleted" }),
      onError: () =>
        toast({ title: "Failed to delete pincode", variant: "destructive" }),
    });
  }

  async function handleSeedDefaults() {
    setIsSeeding(true);
    setSeedProgress(0);
    let added = 0;
    for (const input of DEFAULT_PINCODES) {
      try {
        await new Promise<void>((resolve, reject) => {
          createPincode.mutate(input, {
            onSuccess: () => resolve(),
            onError: () => reject(),
          });
        });
        added++;
      } catch {
        // skip duplicates / errors silently
      }
      setSeedProgress(
        Math.round(
          ((DEFAULT_PINCODES.indexOf(input) + 1) / DEFAULT_PINCODES.length) *
            100,
        ),
      );
    }
    setIsSeeding(false);
    setSeedProgress(0);
    toast({ title: `Loaded ${added} default pincodes` });
  }

  return (
    <div className="space-y-6" data-ocid="shipping.page">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            Shipping Control
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Manage serviceable delivery pincodes
          </p>
        </div>
        <Button
          onClick={() => {
            setShowAddForm((v) => !v);
            setAddForm(emptyForm);
          }}
          className="bg-[#3B5BDB] hover:bg-[#3451c7] text-white gap-2"
          data-ocid="shipping.add_button"
        >
          {showAddForm ? (
            <>
              <X className="w-4 h-4" /> Cancel
            </>
          ) : (
            <>
              <Plus className="w-4 h-4" /> Add Pincode
            </>
          )}
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard
          label="Total Pincodes"
          value={totalCount}
          color="text-slate-900 dark:text-white"
        />
        <StatCard
          label="Active"
          value={activeCount}
          color="text-emerald-600 dark:text-emerald-400"
        />
        <StatCard
          label="Inactive"
          value={inactiveCount}
          color="text-slate-500 dark:text-slate-400"
        />
      </div>

      {/* Load Default Zones Banner */}
      {!isLoading && !error && pincodes.length === 0 && !isSeeding && (
        <div
          className="flex flex-col sm:flex-row items-start sm:items-center gap-4 backdrop-blur-md bg-blue-50/80 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-700/50 shadow-md rounded-xl p-5"
          data-ocid="shipping.seed_banner"
        >
          <div className="flex-1">
            <p className="text-sm font-semibold text-blue-800 dark:text-blue-200">
              No delivery zones configured yet
            </p>
            <p className="text-xs text-blue-600 dark:text-blue-400 mt-0.5">
              Load the default Hyderabad pincode zones (Zone 1 ₹49 · Zone 2 ₹79
              · Zone 3 ₹99) to get started instantly.
            </p>
          </div>
          <Button
            type="button"
            onClick={handleSeedDefaults}
            className="bg-blue-600 hover:bg-blue-700 text-white gap-2 shrink-0"
            data-ocid="shipping.load_defaults_button"
          >
            <Download className="w-4 h-4" /> Load Default Zones
          </Button>
        </div>
      )}

      {isSeeding && (
        <div
          className="flex items-center gap-3 text-sm text-blue-600 dark:text-blue-400"
          data-ocid="shipping.seed_loading_state"
        >
          <div className="h-2 flex-1 bg-blue-100 dark:bg-blue-900/30 rounded-full overflow-hidden">
            <div
              className="h-full bg-blue-500 transition-all duration-300"
              style={{ width: `${seedProgress}%` }}
            />
          </div>
          <span className="shrink-0">
            {seedProgress}% — loading default zones…
          </span>
        </div>
      )}

      {/* Add Form */}
      {showAddForm && (
        <div
          className="backdrop-blur-md bg-white/80 dark:bg-slate-800/80 border border-blue-200 dark:border-blue-700/50 shadow-lg rounded-xl p-6"
          data-ocid="shipping.add_form"
        >
          <h2 className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-4 flex items-center gap-2">
            <MapPin className="w-4 h-4 text-blue-500" /> Add New Pincode
          </h2>
          <form onSubmit={handleAddSubmit}>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
              <div className="space-y-1.5">
                <Label htmlFor="add-code">Pincode (6 digits)</Label>
                <Input
                  id="add-code"
                  value={addForm.code}
                  onChange={(e) =>
                    setAddForm((f) => ({
                      ...f,
                      code: e.target.value.replace(/\D/g, "").slice(0, 6),
                    }))
                  }
                  placeholder="500032"
                  maxLength={6}
                  className="font-mono"
                  data-ocid="shipping.code_input"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="add-area">Area</Label>
                <Input
                  id="add-area"
                  value={addForm.area}
                  onChange={(e) =>
                    setAddForm((f) => ({ ...f, area: e.target.value }))
                  }
                  placeholder="Banjara Hills"
                  data-ocid="shipping.area_input"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="add-city">City</Label>
                <Input
                  id="add-city"
                  value={addForm.city}
                  onChange={(e) =>
                    setAddForm((f) => ({ ...f, city: e.target.value }))
                  }
                  placeholder="Hyderabad"
                  data-ocid="shipping.city_input"
                />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end">
              <div className="space-y-1.5">
                <Label>Delivery Zone</Label>
                <Select
                  value={addForm.zone}
                  onValueChange={(v) => {
                    const z = v as ZoneKey;
                    const charge =
                      ZONE_OPTIONS.find((o) => o.value === z)?.charge ?? 49;
                    setAddForm((f) => ({
                      ...f,
                      zone: z,
                      deliveryCharge: charge,
                    }));
                  }}
                >
                  <SelectTrigger data-ocid="shipping.zone_select">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {ZONE_OPTIONS.map((o) => (
                      <SelectItem key={o.value} value={o.value}>
                        {o.label} — ₹{o.charge}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="add-charge">Delivery Charge (₹)</Label>
                <Input
                  id="add-charge"
                  type="number"
                  min={0}
                  value={addForm.deliveryCharge}
                  onChange={(e) =>
                    setAddForm((f) => ({
                      ...f,
                      deliveryCharge: Number(e.target.value),
                    }))
                  }
                  data-ocid="shipping.charge_input"
                />
              </div>
              <div className="flex items-center gap-3 pb-0.5">
                <label className="flex items-center gap-2 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={addForm.isActive}
                    onChange={(e) =>
                      setAddForm((f) => ({ ...f, isActive: e.target.checked }))
                    }
                    className="w-4 h-4 rounded accent-blue-600"
                    data-ocid="shipping.active_checkbox"
                  />
                  <span className="text-sm text-slate-600 dark:text-slate-400">
                    Active
                  </span>
                </label>
                <Button
                  type="submit"
                  disabled={createPincode.isPending}
                  className="bg-[#3B5BDB] hover:bg-[#3451c7] text-white ml-auto"
                  data-ocid="shipping.submit_button"
                >
                  {createPincode.isPending ? "Adding…" : "Add"}
                </Button>
              </div>
            </div>
          </form>
        </div>
      )}

      {/* Table card */}
      <div className="backdrop-blur-md bg-white/80 dark:bg-slate-800/80 border border-white/20 dark:border-slate-700/50 shadow-lg rounded-xl p-6">
        <div className="mb-4">
          <Input
            placeholder="Search by pincode, area or city…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="max-w-sm"
            data-ocid="shipping.search_input"
          />
        </div>

        {error && (
          <div
            className="flex items-center gap-2 text-red-600 dark:text-red-400 text-sm py-4"
            data-ocid="shipping.error_state"
          >
            <X className="w-4 h-4" /> Failed to load pincodes. Please refresh.
          </div>
        )}

        {isLoading ? (
          <div className="space-y-2" data-ocid="shipping.loading_state">
            {Array.from({ length: 5 }).map((_, i) => (
              <Skeleton key={i} className="h-12 w-full rounded-lg" />
            ))}
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Pincode</TableHead>
                <TableHead>Area</TableHead>
                <TableHead>City</TableHead>
                <TableHead>Zone</TableHead>
                <TableHead>Charge</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Created</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={8}
                    className="text-center py-12 text-slate-400 dark:text-slate-500"
                    data-ocid="shipping.empty_state"
                  >
                    <MapPin className="w-8 h-8 mx-auto mb-2 opacity-30" />
                    <p className="text-sm">
                      {search
                        ? "No pincodes match your search."
                        : "No pincodes added yet. Use 'Load Default Zones' above to seed Hyderabad delivery zones, or add pincodes manually."}
                    </p>
                  </TableCell>
                </TableRow>
              ) : (
                filtered.map((pincode, idx) => (
                  <TableRow
                    key={pincode.id.toString()}
                    data-ocid={`shipping.item.${idx + 1}`}
                  >
                    {editingId === pincode.id ? (
                      // Inline edit row
                      <>
                        <TableCell>
                          <Input
                            value={editForm.code}
                            onChange={(e) =>
                              setEditForm((f) => ({
                                ...f,
                                code: e.target.value
                                  .replace(/\D/g, "")
                                  .slice(0, 6),
                              }))
                            }
                            className="w-28 font-mono text-sm h-8"
                            maxLength={6}
                            data-ocid={`shipping.edit_code_input.${idx + 1}`}
                          />
                        </TableCell>
                        <TableCell>
                          <Input
                            value={editForm.area}
                            onChange={(e) =>
                              setEditForm((f) => ({
                                ...f,
                                area: e.target.value,
                              }))
                            }
                            className="text-sm h-8"
                            data-ocid={`shipping.edit_area_input.${idx + 1}`}
                          />
                        </TableCell>
                        <TableCell>
                          <Input
                            value={editForm.city}
                            onChange={(e) =>
                              setEditForm((f) => ({
                                ...f,
                                city: e.target.value,
                              }))
                            }
                            className="text-sm h-8"
                            data-ocid={`shipping.edit_city_input.${idx + 1}`}
                          />
                        </TableCell>
                        <TableCell>
                          <Select
                            value={editForm.zone}
                            onValueChange={(v) => {
                              const z = v as ZoneKey;
                              const charge =
                                ZONE_OPTIONS.find((o) => o.value === z)
                                  ?.charge ?? 49;
                              setEditForm((f) => ({
                                ...f,
                                zone: z,
                                deliveryCharge: charge,
                              }));
                            }}
                          >
                            <SelectTrigger className="h-8 text-xs w-28">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              {ZONE_OPTIONS.map((o) => (
                                <SelectItem
                                  key={o.value}
                                  value={o.value}
                                  className="text-xs"
                                >
                                  {o.label}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </TableCell>
                        <TableCell>
                          <Input
                            type="number"
                            min={0}
                            value={editForm.deliveryCharge}
                            onChange={(e) =>
                              setEditForm((f) => ({
                                ...f,
                                deliveryCharge: Number(e.target.value),
                              }))
                            }
                            className="text-sm h-8 w-20"
                          />
                        </TableCell>
                        <TableCell>
                          <label className="flex items-center gap-2 cursor-pointer">
                            <input
                              type="checkbox"
                              checked={editForm.isActive}
                              onChange={(e) =>
                                setEditForm((f) => ({
                                  ...f,
                                  isActive: e.target.checked,
                                }))
                              }
                              className="w-4 h-4 rounded accent-blue-600"
                            />
                            <span className="text-xs text-slate-500">
                              {editForm.isActive ? "Active" : "Inactive"}
                            </span>
                          </label>
                        </TableCell>
                        <TableCell />
                        <TableCell className="text-right">
                          <div className="flex items-center justify-end gap-1">
                            <Button
                              type="button"
                              size="sm"
                              disabled={updatePincode.isPending}
                              onClick={() => handleEditSubmit(pincode.id)}
                              className="bg-[#3B5BDB] hover:bg-[#3451c7] text-white h-8 px-3 text-xs"
                              data-ocid={`shipping.save_button.${idx + 1}`}
                            >
                              <CheckCircle2 className="w-3.5 h-3.5 mr-1" />
                              Save
                            </Button>
                            <Button
                              type="button"
                              size="sm"
                              variant="ghost"
                              onClick={cancelEdit}
                              className="h-8 px-2 text-slate-400 hover:text-slate-600"
                              data-ocid={`shipping.cancel_button.${idx + 1}`}
                            >
                              <X className="w-3.5 h-3.5" />
                            </Button>
                          </div>
                        </TableCell>
                      </>
                    ) : (
                      // Normal read row
                      <>
                        <TableCell className="font-mono font-semibold text-slate-800 dark:text-slate-200">
                          {pincode.code}
                        </TableCell>
                        <TableCell className="text-slate-700 dark:text-slate-300">
                          {pincode.area}
                        </TableCell>
                        <TableCell className="text-slate-600 dark:text-slate-400">
                          {pincode.city}
                        </TableCell>
                        <TableCell>
                          {(() => {
                            const pAny = pincode as typeof pincode & {
                              zone?: ZoneKey;
                            };
                            const z = pAny.zone ?? "zone1";
                            const opt = ZONE_OPTIONS.find((o) => o.value === z);
                            return (
                              <span
                                className={`text-xs px-2 py-0.5 rounded-full font-medium ${ZONE_COLORS[z]}`}
                              >
                                {opt?.label ?? z}
                              </span>
                            );
                          })()}
                        </TableCell>
                        <TableCell className="font-medium text-sm">
                          {(() => {
                            const pAny = pincode as typeof pincode & {
                              zone?: ZoneKey;
                              deliveryCharge?: number;
                            };
                            const charge =
                              pAny.deliveryCharge ??
                              ZONE_OPTIONS.find(
                                (o) => o.value === (pAny.zone ?? "zone1"),
                              )?.charge ??
                              49;
                            return `₹${charge}`;
                          })()}
                        </TableCell>
                        <TableCell>
                          {pincode.isActive ? (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400">
                              <CheckCircle2 className="w-3 h-3" /> Active
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-500 dark:bg-slate-700 dark:text-slate-400">
                              Inactive
                            </span>
                          )}
                        </TableCell>
                        <TableCell className="text-xs text-slate-400">
                          {formatDate(pincode.createdAt)}
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex items-center justify-end gap-1">
                            {/* Edit */}
                            <Button
                              type="button"
                              size="icon"
                              variant="ghost"
                              onClick={() => startEdit(pincode)}
                              className="h-8 w-8 text-slate-400 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20"
                              data-ocid={`shipping.edit_button.${idx + 1}`}
                            >
                              <Pencil className="w-3.5 h-3.5" />
                            </Button>
                            {/* Toggle */}
                            <Button
                              type="button"
                              size="icon"
                              variant="ghost"
                              onClick={() => handleToggle(pincode)}
                              disabled={togglePincode.isPending}
                              className={`h-8 w-8 ${
                                pincode.isActive
                                  ? "text-emerald-500 hover:text-orange-500 hover:bg-orange-50 dark:hover:bg-orange-900/20"
                                  : "text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-900/20"
                              }`}
                              data-ocid={`shipping.toggle.${idx + 1}`}
                            >
                              {pincode.isActive ? (
                                <ToggleRight className="w-4 h-4" />
                              ) : (
                                <ToggleLeft className="w-4 h-4" />
                              )}
                            </Button>
                            {/* Delete */}
                            <AlertDialog>
                              <AlertDialogTrigger asChild>
                                <Button
                                  type="button"
                                  size="icon"
                                  variant="ghost"
                                  className="h-8 w-8 text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20"
                                  data-ocid={`shipping.delete_button.${idx + 1}`}
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </Button>
                              </AlertDialogTrigger>
                              <AlertDialogContent data-ocid="shipping.dialog">
                                <AlertDialogHeader>
                                  <AlertDialogTitle>
                                    Delete Pincode?
                                  </AlertDialogTitle>
                                  <AlertDialogDescription>
                                    Remove <strong>{pincode.code}</strong> (
                                    {pincode.area}, {pincode.city}) from
                                    serviceable pincodes. Orders to this pincode
                                    will be blocked.
                                  </AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                  <AlertDialogCancel data-ocid="shipping.cancel_button">
                                    Cancel
                                  </AlertDialogCancel>
                                  <AlertDialogAction
                                    onClick={() => handleDelete(pincode.id)}
                                    className="bg-red-600 hover:bg-red-700 text-white"
                                    data-ocid="shipping.confirm_button"
                                  >
                                    Delete
                                  </AlertDialogAction>
                                </AlertDialogFooter>
                              </AlertDialogContent>
                            </AlertDialog>
                          </div>
                        </TableCell>
                      </>
                    )}
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        )}
      </div>
    </div>
  );
}
