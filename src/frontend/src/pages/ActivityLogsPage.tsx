import type { ActivityLog } from "@/backend";
import SkeletonLoader from "@/components/ui/SkeletonLoader";
import { useActivityLogs } from "@/hooks/useBackend";
import { Activity, Search } from "lucide-react";
import { useMemo, useState } from "react";

const PAGE_SIZE = 10;

function formatDate(ts: bigint): string {
  return new Date(Number(ts) / 1_000_000).toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function Initials({ name }: { name: string }) {
  const parts = name.trim().split(" ");
  const letters =
    parts.length >= 2
      ? `${parts[0][0]}${parts[parts.length - 1][0]}`
      : name.slice(0, 2);
  return (
    <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-blue-600 text-white text-xs font-bold uppercase">
      {letters.toUpperCase()}
    </span>
  );
}

export default function ActivityLogsPage() {
  const { data: logs = [], isLoading } = useActivityLogs() as {
    data: ActivityLog[];
    isLoading: boolean;
  };
  const [search, setSearch] = useState("");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return logs
      .filter((l) => {
        const matchText =
          !q ||
          l.action.toLowerCase().includes(q) ||
          l.admin.toLowerCase().includes(q);
        const ts = Number(l.timestamp) / 1_000_000;
        const fromMs = dateFrom ? new Date(dateFrom).getTime() : 0;
        const toMs = dateTo
          ? new Date(dateTo).getTime() + 86400000
          : Number.POSITIVE_INFINITY;
        return matchText && ts >= fromMs && ts <= toMs;
      })
      .sort((a, b) => Number(b.timestamp) - Number(a.timestamp));
  }, [logs, search, dateFrom, dateTo]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  if (isLoading) return <SkeletonLoader rows={10} />;

  return (
    <div data-ocid="activity_logs.page" className="space-y-5">
      <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
        Activity Logs
      </h1>

      <div className="flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-[200px]">
          <Search
            size={14}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            placeholder="Search by action or admin..."
            data-ocid="activity_logs.search_input"
            className="w-full pl-8 pr-3 py-2 text-sm border border-slate-200 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <input
          type="date"
          value={dateFrom}
          onChange={(e) => {
            setDateFrom(e.target.value);
            setPage(1);
          }}
          data-ocid="activity_logs.date_from.input"
          className="text-sm border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300"
        />
        <input
          type="date"
          value={dateTo}
          onChange={(e) => {
            setDateTo(e.target.value);
            setPage(1);
          }}
          data-ocid="activity_logs.date_to.input"
          className="text-sm border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300"
        />
      </div>

      {paged.length === 0 ? (
        <div
          data-ocid="activity_logs.empty_state"
          className="flex flex-col items-center justify-center py-20 gap-3 text-slate-400"
        >
          <Activity size={48} strokeWidth={1} />
          <p className="font-medium text-lg">No activity logs found.</p>
        </div>
      ) : (
        <div className="backdrop-blur-md bg-white/80 dark:bg-slate-800/80 border border-white/20 dark:border-slate-700/50 shadow-lg rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr>
                  {[
                    "#",
                    "Action",
                    "Admin",
                    "Timestamp",
                    "Details",
                    "Status",
                  ].map((h) => (
                    <th
                      key={h}
                      className="px-4 py-3 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider bg-slate-50/80 dark:bg-slate-700/50"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {paged.map((log, idx) => (
                  <tr
                    key={log.id.toString()}
                    data-ocid={`activity_logs.item.${(page - 1) * PAGE_SIZE + idx + 1}`}
                    className="hover:bg-slate-50/60 dark:hover:bg-slate-700/30 transition-colors"
                  >
                    <td className="px-4 py-3 text-slate-400 border-t border-slate-100 dark:border-slate-700/50">
                      {(page - 1) * PAGE_SIZE + idx + 1}
                    </td>
                    <td className="px-4 py-3 font-semibold text-slate-800 dark:text-slate-200 border-t border-slate-100 dark:border-slate-700/50">
                      {log.action}
                    </td>
                    <td className="px-4 py-3 border-t border-slate-100 dark:border-slate-700/50">
                      <div className="flex items-center gap-2">
                        <Initials name={log.admin} />
                        <span className="text-slate-700 dark:text-slate-300">
                          {log.admin}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-slate-500 dark:text-slate-400 border-t border-slate-100 dark:border-slate-700/50 whitespace-nowrap">
                      {formatDate(log.timestamp)}
                    </td>
                    <td className="px-4 py-3 text-slate-600 dark:text-slate-400 border-t border-slate-100 dark:border-slate-700/50 max-w-[200px] truncate">
                      {log.details}
                    </td>
                    <td className="px-4 py-3 border-t border-slate-100 dark:border-slate-700/50">
                      <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400">
                        Success
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {totalPages > 1 && (
            <div className="flex items-center justify-between px-4 py-3 border-t border-slate-100 dark:border-slate-700/50">
              <p className="text-xs text-slate-500">
                Showing {(page - 1) * PAGE_SIZE + 1}–
                {Math.min(page * PAGE_SIZE, filtered.length)} of{" "}
                {filtered.length}
              </p>
              <div className="flex gap-2">
                <button
                  type="button"
                  data-ocid="activity_logs.pagination_prev"
                  disabled={page === 1}
                  onClick={() => setPage((p) => p - 1)}
                  className="px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 disabled:opacity-40 hover:bg-slate-50 transition-colors"
                >
                  Previous
                </button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                  (p) => (
                    <button
                      key={p}
                      type="button"
                      data-ocid={`activity_logs.page.${p}`}
                      onClick={() => setPage(p)}
                      className={`px-3 py-1.5 text-xs rounded-lg border transition-colors ${
                        page === p
                          ? "bg-blue-600 text-white border-blue-600"
                          : "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 hover:bg-slate-50"
                      }`}
                    >
                      {p}
                    </button>
                  ),
                )}
                <button
                  type="button"
                  data-ocid="activity_logs.pagination_next"
                  disabled={page === totalPages}
                  onClick={() => setPage((p) => p + 1)}
                  className="px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 disabled:opacity-40 hover:bg-slate-50 transition-colors"
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
