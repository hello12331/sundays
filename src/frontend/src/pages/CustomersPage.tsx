import type { Customer, Order } from "@/backend";
import StatusBadge from "@/components/ui/StatusBadge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useCustomers, useOrders } from "@/hooks/useBackend";
import { useNavigate } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight, Users } from "lucide-react";
import { useState } from "react";

const formatDate = (ts: bigint) => new Date(Number(ts)).toLocaleDateString();
const PAGE_SIZE = 10;

function getInitials(name: string) {
  return name
    .split(" ")
    .slice(0, 2)
    .map((p) => p[0])
    .join("")
    .toUpperCase();
}

function customerStats(customerId: bigint, orders: Order[]) {
  const customerOrders = orders.filter((o) => o.customerId === customerId);
  const totalSpend = customerOrders.reduce((sum, o) => sum + o.totalAmount, 0);
  return { orderCount: customerOrders.length, totalSpend };
}

function CustomerStatusBadge({ status }: { status: string }) {
  if (status === "active")
    return <StatusBadge variant="Active">Active</StatusBadge>;
  if (status === "blocked")
    return <StatusBadge variant="destructive">Blocked</StatusBadge>;
  return <StatusBadge variant="outline">{status}</StatusBadge>;
}

export default function CustomersPage() {
  const { data: customers = [], isLoading: loadingCustomers } = useCustomers();
  const { data: orders = [], isLoading: loadingOrders } = useOrders();
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const filtered = customers.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.email.toLowerCase().includes(search.toLowerCase()) ||
      c.phone.includes(search),
  );

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const isLoading = loadingCustomers || loadingOrders;

  return (
    <div className="space-y-6" data-ocid="customers.page">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            Customers
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            {customers.length} total customers
          </p>
        </div>
      </div>

      <div className="backdrop-blur-md bg-white/80 dark:bg-slate-800/80 border border-white/20 dark:border-slate-700/50 shadow-lg rounded-xl p-6">
        <div className="mb-4">
          <Input
            placeholder="Search by name, email or phone…"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            className="max-w-sm"
            data-ocid="customers.search_input"
          />
        </div>
        {isLoading ? (
          <div className="space-y-2">
            {Array.from({ length: 8 }).map((_, i) => (
              <Skeleton key={i} className="h-14 w-full rounded-lg" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div
            className="text-center py-16 text-muted-foreground"
            data-ocid="customers.empty_state"
          >
            <Users className="w-10 h-10 mx-auto mb-3 opacity-30" />
            <p className="text-sm">
              {search ? "No customers match your search" : "No customers yet"}
            </p>
          </div>
        ) : (
          <>
            <div className="rounded-xl border border-white/20 dark:border-slate-700/50 overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow className="bg-muted/30">
                    <TableHead>Customer</TableHead>
                    <TableHead>Phone</TableHead>
                    <TableHead className="text-right">Orders</TableHead>
                    <TableHead className="text-right">Total Spend</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Joined</TableHead>
                    <TableHead />
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {paginated.map((customer: Customer, idx) => {
                    const { orderCount, totalSpend } = customerStats(
                      customer.id,
                      orders,
                    );
                    return (
                      <TableRow
                        key={customer.id.toString()}
                        className="hover:bg-muted/40 transition-colors cursor-pointer"
                        data-ocid={`customers.item.${(page - 1) * PAGE_SIZE + idx + 1}`}
                      >
                        <TableCell>
                          <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-full bg-blue-100 text-blue-600 dark:bg-blue-900/40 dark:text-blue-300 flex items-center justify-center font-semibold text-sm flex-shrink-0">
                              {getInitials(customer.name)}
                            </div>
                            <div className="min-w-0">
                              <div className="font-medium text-sm text-slate-900 dark:text-white truncate">
                                {customer.name}
                              </div>
                              <div className="text-xs text-muted-foreground truncate">
                                {customer.email}
                              </div>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell className="text-sm text-muted-foreground">
                          {customer.phone || "—"}
                        </TableCell>
                        <TableCell className="text-right font-medium">
                          {orderCount}
                        </TableCell>
                        <TableCell className="text-right font-medium">
                          ₹{totalSpend.toLocaleString()}
                        </TableCell>
                        <TableCell>
                          <CustomerStatusBadge status={customer.status} />
                        </TableCell>
                        <TableCell className="text-sm text-muted-foreground">
                          {formatDate(customer.createdAt)}
                        </TableCell>
                        <TableCell>
                          <Button
                            size="sm"
                            variant="outline"
                            className="h-7 text-xs"
                            onClick={() =>
                              navigate({
                                to: `/admin/customers/${customer.id.toString()}`,
                              })
                            }
                            data-ocid={`customers.view_button.${(page - 1) * PAGE_SIZE + idx + 1}`}
                          >
                            View
                          </Button>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </div>
            {totalPages > 1 && (
              <div className="flex items-center justify-between mt-4">
                <p className="text-sm text-muted-foreground">
                  Showing {(page - 1) * PAGE_SIZE + 1}–
                  {Math.min(page * PAGE_SIZE, filtered.length)} of{" "}
                  {filtered.length}
                </p>
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    disabled={page === 1}
                    onClick={() => setPage((p) => p - 1)}
                    data-ocid="customers.pagination_prev"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    disabled={page === totalPages}
                    onClick={() => setPage((p) => p + 1)}
                    data-ocid="customers.pagination_next"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
