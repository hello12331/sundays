import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Download, Printer } from "lucide-react";
import { useState } from "react";

function exportCSV(
  headers: string[],
  rows: (string | number)[][],
  filename: string,
) {
  const lines = [headers.join(","), ...rows.map((r) => r.join(","))];
  const blob = new Blob([lines.join("\n")], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="backdrop-blur-md bg-white/80 dark:bg-slate-800/80 border border-white/20 dark:border-slate-700/50 shadow-lg rounded-xl p-5">
      <p className="text-xs text-slate-500 dark:text-slate-400">{label}</p>
      <p className="text-2xl font-bold text-slate-900 dark:text-white mt-1">
        {value}
      </p>
    </div>
  );
}

function TableWrap({ children }: { children: React.ReactNode }) {
  return (
    <div className="backdrop-blur-md bg-white/80 dark:bg-slate-800/80 border border-white/20 dark:border-slate-700/50 shadow-lg rounded-xl overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">{children}</table>
      </div>
    </div>
  );
}

function Th({ children }: { children: React.ReactNode }) {
  return (
    <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider bg-slate-50/80 dark:bg-slate-700/50">
      {children}
    </th>
  );
}

function Td({ children }: { children: React.ReactNode }) {
  return (
    <td className="px-4 py-3 text-slate-700 dark:text-slate-300 border-t border-slate-100 dark:border-slate-700/50">
      {children}
    </td>
  );
}

const SALES_DATA: {
  month: string;
  orders: number;
  revenue: number;
  avg: number;
  top: string;
}[] = [];

const REV_DATA: {
  month: string;
  gross: number;
  tax: number;
  shipping: number;
  net: number;
}[] = [];

const INV_DATA: {
  name: string;
  cat: string;
  stock: number;
  reserved: number;
  avail: number;
  status: string;
}[] = [];

const COUPON_DATA: {
  code: string;
  type: string;
  used: number;
  savings: number;
  expiry: string;
  status: string;
}[] = [];

export default function ReportsPage() {
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");

  return (
    <div data-ocid="reports.page" className="space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
          Reports
        </h1>
        <div className="flex items-center gap-3">
          <input
            type="date"
            value={dateFrom}
            onChange={(e) => setDateFrom(e.target.value)}
            data-ocid="reports.date_from.input"
            className="text-sm border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-1.5 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300"
          />
          <span className="text-slate-400 text-sm">to</span>
          <input
            type="date"
            value={dateTo}
            onChange={(e) => setDateTo(e.target.value)}
            data-ocid="reports.date_to.input"
            className="text-sm border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-1.5 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300"
          />
        </div>
      </div>

      <Tabs defaultValue="sales" data-ocid="reports.tabs">
        <TabsList className="bg-white/80 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700">
          <TabsTrigger value="sales" data-ocid="reports.sales.tab">
            Sales
          </TabsTrigger>
          <TabsTrigger value="revenue" data-ocid="reports.revenue.tab">
            Revenue
          </TabsTrigger>
          <TabsTrigger value="inventory" data-ocid="reports.inventory.tab">
            Inventory
          </TabsTrigger>
          <TabsTrigger value="coupons" data-ocid="reports.coupons.tab">
            Coupons
          </TabsTrigger>
        </TabsList>

        <TabsContent value="sales" className="space-y-4 mt-4">
          <div className="grid grid-cols-3 gap-4">
            <StatCard label="Total Sales" value="₹0" />
            <StatCard label="Total Orders" value="0" />
            <StatCard label="Avg Order Value" value="₹0" />
          </div>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              data-ocid="reports.sales.export_button"
              onClick={() =>
                exportCSV(
                  ["Date", "Orders", "Revenue", "Avg Order", "Top Product"],
                  SALES_DATA.map((r) => [
                    r.month,
                    r.orders,
                    r.revenue,
                    r.avg,
                    r.top,
                  ]),
                  "sales-report.csv",
                )
              }
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors"
            >
              <Download size={14} /> Export CSV
            </button>
            <button
              type="button"
              data-ocid="reports.sales.print_button"
              onClick={() => window.print()}
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
            >
              <Printer size={14} /> Print
            </button>
          </div>
          <TableWrap>
            <thead>
              <tr>
                <Th>Date</Th>
                <Th>Orders</Th>
                <Th>Revenue</Th>
                <Th>Avg Order</Th>
                <Th>Top Product</Th>
              </tr>
            </thead>
            <tbody>
              {SALES_DATA.length === 0 ? (
                <tr>
                  <td
                    colSpan={5}
                    className="px-4 py-10 text-center text-sm text-slate-400 dark:text-slate-500"
                  >
                    No sales data yet.
                  </td>
                </tr>
              ) : (
                SALES_DATA.map((r, i) => (
                  <tr
                    key={`sales-${i}`}
                    data-ocid={`reports.sales.item.${i + 1}`}
                  >
                    <Td>{r.month}</Td>
                    <Td>{r.orders}</Td>
                    <Td>₹{r.revenue.toLocaleString("en-IN")}</Td>
                    <Td>₹{r.avg.toLocaleString("en-IN")}</Td>
                    <Td>{r.top}</Td>
                  </tr>
                ))
              )}
            </tbody>
          </TableWrap>
        </TabsContent>

        <TabsContent value="revenue" className="space-y-4 mt-4">
          <div className="grid grid-cols-3 gap-4">
            <StatCard label="Gross Revenue" value="₹0" />
            <StatCard label="Net Revenue" value="₹0" />
            <StatCard label="Total Tax" value="₹0" />
          </div>
          <div className="flex justify-end">
            <button
              type="button"
              data-ocid="reports.revenue.export_button"
              onClick={() =>
                exportCSV(
                  ["Month", "Gross", "Tax", "Shipping", "Net"],
                  REV_DATA.map((r) => [
                    r.month,
                    r.gross,
                    r.tax,
                    r.shipping,
                    r.net,
                  ]),
                  "revenue-report.csv",
                )
              }
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors"
            >
              <Download size={14} /> Export CSV
            </button>
          </div>
          <TableWrap>
            <thead>
              <tr>
                <Th>Month</Th>
                <Th>Gross</Th>
                <Th>Tax</Th>
                <Th>Shipping</Th>
                <Th>Net</Th>
              </tr>
            </thead>
            <tbody>
              {REV_DATA.length === 0 ? (
                <tr>
                  <td
                    colSpan={5}
                    className="px-4 py-10 text-center text-sm text-slate-400 dark:text-slate-500"
                  >
                    No revenue data yet — revenue will appear here once orders
                    are placed.
                  </td>
                </tr>
              ) : (
                REV_DATA.map((r, i) => (
                  <tr
                    key={`rev-${i}`}
                    data-ocid={`reports.revenue.item.${i + 1}`}
                  >
                    <Td>{r.month}</Td>
                    <Td>₹{r.gross.toLocaleString("en-IN")}</Td>
                    <Td>₹{r.tax.toLocaleString("en-IN")}</Td>
                    <Td>₹{r.shipping.toLocaleString("en-IN")}</Td>
                    <Td>₹{r.net.toLocaleString("en-IN")}</Td>
                  </tr>
                ))
              )}
            </tbody>
          </TableWrap>
        </TabsContent>

        <TabsContent value="inventory" className="space-y-4 mt-4">
          <div className="grid grid-cols-3 gap-4">
            <StatCard label="Total SKUs" value="0" />
            <StatCard label="Low Stock" value="0" />
            <StatCard label="Out of Stock" value="0" />
          </div>
          <div className="flex justify-end">
            <button
              type="button"
              data-ocid="reports.inventory.export_button"
              onClick={() =>
                exportCSV(
                  [
                    "Product",
                    "Category",
                    "Stock",
                    "Reserved",
                    "Available",
                    "Status",
                  ],
                  INV_DATA.map((r) => [
                    r.name,
                    r.cat,
                    r.stock,
                    r.reserved,
                    r.avail,
                    r.status,
                  ]),
                  "inventory-report.csv",
                )
              }
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors"
            >
              <Download size={14} /> Export CSV
            </button>
          </div>
          <TableWrap>
            <thead>
              <tr>
                <Th>Product</Th>
                <Th>Category</Th>
                <Th>Stock</Th>
                <Th>Reserved</Th>
                <Th>Available</Th>
                <Th>Status</Th>
              </tr>
            </thead>
            <tbody>
              {INV_DATA.length === 0 ? (
                <tr>
                  <td
                    colSpan={6}
                    className="px-4 py-10 text-center text-sm text-slate-400 dark:text-slate-500"
                  >
                    No inventory data yet — products will appear here once stock
                    is tracked.
                  </td>
                </tr>
              ) : (
                INV_DATA.map((r, i) => (
                  <tr
                    key={`inv-${i}`}
                    data-ocid={`reports.inventory.item.${i + 1}`}
                  >
                    <Td>{r.name}</Td>
                    <Td>{r.cat}</Td>
                    <Td>{r.stock}</Td>
                    <Td>{r.reserved}</Td>
                    <Td>{r.avail}</Td>
                    <Td>
                      <span
                        className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                          r.status === "Low Stock"
                            ? "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400"
                            : "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                        }`}
                      >
                        {r.status}
                      </span>
                    </Td>
                  </tr>
                ))
              )}
            </tbody>
          </TableWrap>
        </TabsContent>

        <TabsContent value="coupons" className="space-y-4 mt-4">
          <div className="grid grid-cols-3 gap-4">
            <StatCard label="Active Coupons" value="0" />
            <StatCard label="Total Discounts Given" value="₹0" />
            <StatCard label="Most Used" value="—" />
          </div>
          <div className="flex justify-end">
            <button
              type="button"
              data-ocid="reports.coupons.export_button"
              onClick={() =>
                exportCSV(
                  ["Code", "Type", "Used", "Savings", "Expiry", "Status"],
                  COUPON_DATA.map((r) => [
                    r.code,
                    r.type,
                    r.used,
                    r.savings,
                    r.expiry,
                    r.status,
                  ]),
                  "coupon-report.csv",
                )
              }
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors"
            >
              <Download size={14} /> Export CSV
            </button>
          </div>
          <TableWrap>
            <thead>
              <tr>
                <Th>Code</Th>
                <Th>Type</Th>
                <Th>Used</Th>
                <Th>Savings</Th>
                <Th>Expiry</Th>
                <Th>Status</Th>
              </tr>
            </thead>
            <tbody>
              {COUPON_DATA.length === 0 ? (
                <tr>
                  <td
                    colSpan={6}
                    className="px-4 py-10 text-center text-sm text-slate-400 dark:text-slate-500"
                  >
                    No coupon usage data yet.
                  </td>
                </tr>
              ) : (
                COUPON_DATA.map((r, i) => (
                  <tr
                    key={`coupon-${i}`}
                    data-ocid={`reports.coupons.item.${i + 1}`}
                  >
                    <Td>
                      <span className="font-mono font-semibold">{r.code}</span>
                    </Td>
                    <Td>{r.type}</Td>
                    <Td>{r.used}</Td>
                    <Td>₹{r.savings.toLocaleString("en-IN")}</Td>
                    <Td>{r.expiry}</Td>
                    <Td>
                      <span className="px-2 py-0.5 rounded-full text-xs bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400">
                        {r.status}
                      </span>
                    </Td>
                  </tr>
                ))
              )}
            </tbody>
          </TableWrap>
        </TabsContent>
      </Tabs>
    </div>
  );
}
