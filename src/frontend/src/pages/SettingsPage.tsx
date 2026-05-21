import type { SettingsInput } from "@/backend";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import {
  useChangeAdminPassword,
  useSettings,
  useUpdateSettings,
} from "@/hooks/useBackend";
import { useThemeStore } from "@/store/theme";
import { useState } from "react";
import { useForm } from "react-hook-form";

type StoreFields = {
  storeName: string;
  storeAddress: string;
  contactEmail: string;
  contactPhone: string;
};
type SeoFields = { seoTitle: string; seoDesc: string; seoKeywords: string };
type PwdFields = {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
};

const inputCls =
  "w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed";

function SectionCard({
  title,
  children,
}: { title: string; children: React.ReactNode }) {
  return (
    <div className="backdrop-blur-md bg-white/80 dark:bg-slate-800/80 border border-white/20 dark:border-slate-700/50 shadow-lg rounded-xl p-6 space-y-4">
      <h2 className="text-base font-semibold text-slate-900 dark:text-white">
        {title}
      </h2>
      {children}
    </div>
  );
}

function FieldRow({
  label,
  children,
}: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1">
      <Label className="text-xs text-slate-500 dark:text-slate-400 font-medium uppercase tracking-wider">
        {label}
      </Label>
      {children}
    </div>
  );
}

const PALETTE = [
  { name: "Royal Blue", hex: "#3B5BDB" },
  { name: "Midnight", hex: "#0F172A" },
  { name: "Slate Dark", hex: "#1E293B" },
  { name: "Soft White", hex: "#F8FAFC" },
];

export default function SettingsPage() {
  const { data: settings } = useSettings();
  const updateSettings = useUpdateSettings();
  const changePwd = useChangeAdminPassword();
  const { isDark, toggle } = useThemeStore();
  const { toast } = useToast();
  const [pwdError, setPwdError] = useState("");
  const [backupFile, setBackupFile] = useState<string | null>(null);

  const storeForm = useForm<StoreFields>({
    values: {
      storeName: settings?.storeName ?? "",
      storeAddress: settings?.storeAddress ?? "",
      contactEmail: settings?.contactEmail ?? "",
      contactPhone: settings?.contactPhone ?? "",
    },
  });
  const seoForm = useForm<SeoFields>({
    values: {
      seoTitle: settings?.seoTitle ?? "",
      seoDesc: settings?.seoDesc ?? "",
      seoKeywords: settings?.seoKeywords ?? "",
    },
  });
  const pwdForm = useForm<PwdFields>();

  function buildInput(overrides: Partial<SettingsInput>): SettingsInput {
    return {
      storeName: settings?.storeName ?? "",
      storeAddress: settings?.storeAddress ?? "",
      contactEmail: settings?.contactEmail ?? "",
      contactPhone: settings?.contactPhone ?? "",
      seoTitle: settings?.seoTitle ?? "",
      seoDesc: settings?.seoDesc ?? "",
      seoKeywords: settings?.seoKeywords ?? "",
      sessionTimeout: settings?.sessionTimeout ?? 15n,
      ...overrides,
    };
  }

  async function onSaveStore(data: StoreFields) {
    try {
      await updateSettings.mutateAsync(buildInput(data));
      toast({ title: "Store settings saved" });
    } catch {
      toast({ title: "Failed to save", variant: "destructive" });
    }
  }

  async function onSaveSeo(data: SeoFields) {
    try {
      await updateSettings.mutateAsync(buildInput(data));
      toast({ title: "SEO settings saved" });
    } catch {
      toast({ title: "Failed to save", variant: "destructive" });
    }
  }

  async function onChangePwd(data: PwdFields) {
    setPwdError("");
    if (data.newPassword !== data.confirmPassword) {
      setPwdError("New passwords do not match.");
      return;
    }
    const res = await changePwd.mutateAsync({
      oldPwd: data.currentPassword,
      newPwd: data.newPassword,
    });
    if (res.__kind__ === "ok") {
      toast({ title: "Password changed successfully" });
      pwdForm.reset();
    } else {
      toast({ title: res.err, variant: "destructive" });
    }
  }

  function handleExportData() {
    const payload = {
      exportedAt: new Date().toISOString(),
      settings: settings ?? {},
      note: "SUNDAYS backup",
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `sundays-backup-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div data-ocid="settings.page" className="space-y-5">
      <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
        Settings
      </h1>

      <Tabs defaultValue="store" data-ocid="settings.tabs">
        <TabsList className="flex-wrap h-auto bg-white/80 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700">
          {["store", "seo", "theme", "security", "backup"].map((t) => (
            <TabsTrigger
              key={t}
              value={t}
              data-ocid={`settings.${t}.tab`}
              className="capitalize"
            >
              {t === "seo" ? "SEO" : t.charAt(0).toUpperCase() + t.slice(1)}
            </TabsTrigger>
          ))}
        </TabsList>

        <TabsContent value="store" className="mt-4">
          <SectionCard title="Store Information">
            <form
              onSubmit={storeForm.handleSubmit(onSaveStore)}
              className="space-y-4"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FieldRow label="Store Name">
                  <input
                    {...storeForm.register("storeName")}
                    className={inputCls}
                    data-ocid="settings.store_name.input"
                  />
                </FieldRow>
                <FieldRow label="Contact Email">
                  <input
                    {...storeForm.register("contactEmail")}
                    className={inputCls}
                    data-ocid="settings.contact_email.input"
                  />
                </FieldRow>
                <FieldRow label="Contact Phone">
                  <input
                    {...storeForm.register("contactPhone")}
                    className={inputCls}
                    data-ocid="settings.contact_phone.input"
                  />
                </FieldRow>
              </div>
              <FieldRow label="Store Address">
                <textarea
                  {...storeForm.register("storeAddress")}
                  rows={3}
                  className={inputCls}
                  data-ocid="settings.store_address.textarea"
                />
              </FieldRow>
              <div className="flex justify-end">
                <button
                  type="submit"
                  data-ocid="settings.store.submit_button"
                  disabled={updateSettings.isPending}
                  className="px-5 py-2 text-sm font-medium rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors disabled:opacity-60"
                >
                  {updateSettings.isPending ? "Saving..." : "Save Changes"}
                </button>
              </div>
            </form>
          </SectionCard>
        </TabsContent>

        <TabsContent value="seo" className="mt-4">
          <SectionCard title="SEO Settings">
            <form
              onSubmit={seoForm.handleSubmit(onSaveSeo)}
              className="space-y-4"
            >
              <FieldRow label="SEO Title">
                <input
                  {...seoForm.register("seoTitle")}
                  className={inputCls}
                  data-ocid="settings.seo_title.input"
                />
              </FieldRow>
              <FieldRow label="Meta Description">
                <textarea
                  {...seoForm.register("seoDesc")}
                  rows={3}
                  className={inputCls}
                  data-ocid="settings.seo_desc.textarea"
                />
              </FieldRow>
              <FieldRow label="Keywords">
                <input
                  {...seoForm.register("seoKeywords")}
                  className={inputCls}
                  data-ocid="settings.seo_keywords.input"
                />
              </FieldRow>
              <div className="flex justify-end">
                <button
                  type="submit"
                  data-ocid="settings.seo.submit_button"
                  disabled={updateSettings.isPending}
                  className="px-5 py-2 text-sm font-medium rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors disabled:opacity-60"
                >
                  {updateSettings.isPending ? "Saving..." : "Save SEO"}
                </button>
              </div>
            </form>
          </SectionCard>
        </TabsContent>

        <TabsContent value="theme" className="mt-4">
          <SectionCard title="Theme & Appearance">
            <div className="flex items-center justify-between p-4 rounded-lg border border-slate-200 dark:border-slate-700">
              <div>
                <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
                  Dark Mode
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Toggle between light and dark theme
                </p>
              </div>
              <Switch
                id="theme-toggle"
                data-ocid="settings.theme.toggle"
                checked={isDark}
                onCheckedChange={toggle}
              />
            </div>
            <div className="space-y-2">
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                Color Palette
              </p>
              <div className="flex gap-3 flex-wrap">
                {PALETTE.map((c) => (
                  <div key={c.hex} className="flex flex-col items-center gap-1">
                    <div
                      className="w-10 h-10 rounded-lg shadow border border-white/20"
                      style={{ backgroundColor: c.hex }}
                    />
                    <span className="text-xs text-slate-500 dark:text-slate-400">
                      {c.name}
                    </span>
                    <span className="text-xs font-mono text-slate-400">
                      {c.hex}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </SectionCard>
        </TabsContent>

        <TabsContent value="security" className="mt-4">
          <SectionCard title="Change Admin Password">
            <form
              onSubmit={pwdForm.handleSubmit(onChangePwd)}
              className="space-y-4"
            >
              <FieldRow label="Current Password">
                <input
                  type="password"
                  {...pwdForm.register("currentPassword", { required: true })}
                  className={inputCls}
                  data-ocid="settings.current_password.input"
                />
              </FieldRow>
              <FieldRow label="New Password">
                <input
                  type="password"
                  {...pwdForm.register("newPassword", {
                    required: true,
                    minLength: 6,
                  })}
                  className={inputCls}
                  data-ocid="settings.new_password.input"
                />
              </FieldRow>
              <FieldRow label="Confirm New Password">
                <input
                  type="password"
                  {...pwdForm.register("confirmPassword", { required: true })}
                  className={inputCls}
                  data-ocid="settings.confirm_password.input"
                />
              </FieldRow>
              {pwdError && (
                <p
                  data-ocid="settings.pwd.error_state"
                  className="text-sm text-red-500"
                >
                  {pwdError}
                </p>
              )}
              <div className="flex justify-end">
                <button
                  type="submit"
                  data-ocid="settings.security.submit_button"
                  disabled={changePwd.isPending}
                  className="px-5 py-2 text-sm font-medium rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors disabled:opacity-60"
                >
                  {changePwd.isPending ? "Updating..." : "Update Password"}
                </button>
              </div>
            </form>
          </SectionCard>
        </TabsContent>

        <TabsContent value="backup" className="mt-4">
          <SectionCard title="Backup & Restore">
            <div className="flex items-center justify-between p-4 rounded-lg border border-slate-200 dark:border-slate-700">
              <div>
                <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
                  Export All Data
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Download a full JSON backup of your store data
                </p>
              </div>
              <button
                type="button"
                data-ocid="settings.backup.export_button"
                onClick={handleExportData}
                className="px-4 py-2 text-sm font-medium rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors"
              >
                Export JSON
              </button>
            </div>
            <div className="p-4 rounded-lg border border-slate-200 dark:border-slate-700 space-y-3">
              <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
                Import Data
              </p>
              <input
                type="file"
                accept=".json"
                data-ocid="settings.backup.import_button"
                onChange={(e) =>
                  setBackupFile(e.target.files?.[0]?.name ?? null)
                }
                className="block w-full text-sm text-slate-600 dark:text-slate-400 file:mr-3 file:py-1.5 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-blue-50 file:text-blue-700 dark:file:bg-blue-900/30 dark:file:text-blue-400 hover:file:bg-blue-100 transition-colors"
              />
              {backupFile && (
                <p className="text-xs text-slate-500">{backupFile}</p>
              )}
              <div className="text-xs text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-700/40 rounded px-3 py-2">
                Import not yet supported. Please contact support for data
                restoration.
              </div>
            </div>
          </SectionCard>
        </TabsContent>
      </Tabs>
    </div>
  );
}
