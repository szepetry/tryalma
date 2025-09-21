"use client";
import { useEffect, useState, useCallback } from "react";
import { AdminTab, Prospect, ProspectStatus } from "@/types";
import ProspectRow from "@/components/ProspectRow";
import { Filters } from "@/app/admin/prospects/components/Filters";
import { Table, TableHead, TableHeaderCell } from "@/components/layout/Table";
import { Pagination } from "@/components/Pagination";
import { Sidebar } from "./components/Sidebar";
import Button from "@/components/button/Button";

export default function Prospects() {
  const [activeTab, setActiveTab] = useState<AdminTab>(AdminTab.PROSPECTS);
  const [prospects, setProspects] = useState<Prospect[]>([]);
  const [filtered, setFiltered] = useState<Prospect[]>([]);
  const [page, setPage] = useState(1);

  const [sortField, setSortField] = useState<
    "name" | "submitted" | "status" | "country" | null
  >(null);
  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc");

  useEffect(() => {
    (async () => {
      const res = await fetch("/api/prospects");
      const j = await res.json();
      setProspects(j.prospects ?? []);
      setFiltered(j.prospects ?? []);
    })();
  }, []);

  const handleSearch = useCallback(
    (q: string) => {
      setFiltered(
        prospects.filter((p) =>
          [p.firstName, p.lastName, p.email]
            .join(" ")
            .toLowerCase()
            .includes(q.toLowerCase())
        )
      );
    },
    [prospects]
  );

  const handleStatusFilter = useCallback(
    (s: string) => {
      setFiltered(s ? prospects.filter((p) => p.status === s) : prospects);
    },
    [prospects]
  );

  const onStatusChange = useCallback((id: string, status: ProspectStatus) => {
    setProspects((prev) =>
      prev.map((l) => (l.id === id ? { ...l, status } : l))
    );
    setFiltered((prev) =>
      prev.map((l) => (l.id === id ? { ...l, status } : l))
    );
  }, []);

  const handleSort = useCallback(
    (field: "name" | "submitted" | "status" | "country") => {
      let dir: "asc" | "desc" = "asc";
      if (sortField === field && sortDir === "asc") {
        dir = "desc";
      }
      setSortField(field);
      setSortDir(dir);

      setFiltered((prev) => {
        return [...prev].sort((a, b) => {
          let valA, valB;
          if (field === "name") {
            valA = `${a.firstName} ${a.lastName}`.toLowerCase();
            valB = `${b.firstName} ${b.lastName}`.toLowerCase();
          } else if (field === "submitted") {
            valA = new Date(a.createdAt).getTime();
            valB = new Date(b.createdAt).getTime();
          } else if (field === "status") {
            valA = a.status.toLowerCase();
            valB = b.status.toLowerCase();
          } else if (field === "country") {
            valA = a.country.toLowerCase();
            valB = b.country.toLowerCase();
          }
          if (valA && valB && valA < valB) return dir === "asc" ? -1 : 1;
          if (valA && valB && valA > valB) return dir === "asc" ? 1 : -1;
          return 0;
        });
      });
    },
    [sortField, sortDir]
  );

  async function logout() {
    await fetch("/api/logout", { method: "POST" });
    window.location.href = "/admin/login";
  }

  return (
    <div className="flex flex-col lg:flex-row min-h-screen">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      {activeTab === AdminTab.PROSPECTS && (
        <section className="flex-1 p-6">
          <h2>Leads</h2>
          <div className="topspace">
            <Filters
              onSearch={handleSearch}
              onStatusFilter={handleStatusFilter}
            />
          </div>
          <div className="topspace rounded-xl border border-gray-200 overflow-x-auto">
            <div className="min-w-full inline-block align-middle">
              <Table>
                <TableHead>
                  <TableHeaderCell
                    sortable
                    onSort={() => handleSort("name")}
                    sorted={sortDir}
                    isActive={sortField === "name"}
                  >
                    Name
                  </TableHeaderCell>
                  <TableHeaderCell
                    sortable
                    onSort={() => handleSort("submitted")}
                    sorted={sortDir}
                    isActive={sortField === "submitted"}
                  >
                    Submitted
                  </TableHeaderCell>
                  <TableHeaderCell
                    sortable
                    onSort={() => handleSort("status")}
                    sorted={sortDir}
                    isActive={sortField === "status"}
                  >
                    Status
                  </TableHeaderCell>
                  <TableHeaderCell
                    sortable
                    onSort={() => handleSort("country")}
                    sorted={sortDir}
                    isActive={sortField === "country"}
                  >
                    Country
                  </TableHeaderCell>
                  <TableHeaderCell>LinkedIn</TableHeaderCell>
                  <TableHeaderCell>Email</TableHeaderCell>
                  <TableHeaderCell>Visas</TableHeaderCell>
                  <TableHeaderCell>Action</TableHeaderCell>
                </TableHead>
                <tbody>
                  {filtered.slice((page - 1) * 10, page * 10).map((p) => (
                    <ProspectRow
                      key={p.id}
                      prospect={p}
                      onStatusChange={onStatusChange}
                    />
                  ))}
                </tbody>
              </Table>
            </div>
            <Pagination
              page={page}
              totalPages={Math.ceil(filtered.length / 10)}
              onPageChange={setPage}
            />
          </div>
        </section>
      )}
      {activeTab === AdminTab.SETTINGS && (
        <section className="flex-1 p-6">
          <h2>Settings</h2>
          <div className="topspace">
            <Button onClick={logout}>Logout</Button>
          </div>
        </section>
      )}
    </div>
  );
}
