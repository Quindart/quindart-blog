"use client";

import Link from "next/link";
import { useState } from "react";
import { Search } from "lucide-react";
import RowActions from "@/components/admin/RowActions";
import StatusBadge from "@/components/admin/StatusBadge";
import Thumbnail from "@/components/admin/Thumbnail";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

export interface ContentRow {
  id: number;
  title: string;
  slug: string;
  image: string | null;
  category: string | null;
  date: string;
  /** Posts only. */
  status?: string;
  editHref: string;
  viewHref: string;
  deleteUrl: string;
}

const FILTERS = [
  { value: "all", label: "All" },
  { value: "published", label: "Published" },
  { value: "draft", label: "Drafts" },
];

// The list of posts or projects, with search and, for posts, a status filter.
export default function ContentTable({
  kind,
  rows,
  newHref,
}: {
  kind: "post" | "project";
  rows: ContentRow[];
  newHref: string;
}) {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");
  const isPosts = kind === "post";

  if (!rows.length)
    return (
      <Card className="grid place-items-center gap-2 rounded-2xl border-dashed px-6 py-20 text-center shadow-none">
        <h2 className="font-display text-xl font-semibold tracking-tight">
          No {kind}s yet
        </h2>
        <p className="text-sm text-muted-foreground">
          {isPosts
            ? "Write the first one. It stays a draft until you publish it."
            : "Add the first one to show it on the projects page."}
        </p>
        <Button asChild className="mt-4">
          <Link href={newHref}>New {kind}</Link>
        </Button>
      </Card>
    );

  const needle = query.trim().toLowerCase();
  const shown = rows.filter(
    (row) =>
      (status === "all" || row.status === status) &&
      `${row.title} ${row.slug} ${row.category ?? ""}`
        .toLowerCase()
        .includes(needle),
  );

  return (
    <Card className="overflow-hidden rounded-2xl shadow-none">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b p-4">
        <div className="relative w-full sm:w-72">
          <Search
            size={16}
            aria-hidden="true"
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
          />
          <Input
            type="search"
            aria-label={`Search ${kind}s`}
            placeholder={`Search ${kind}s…`}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="pl-9"
          />
        </div>
        {isPosts && (
          <Tabs value={status} onValueChange={setStatus}>
            <TabsList aria-label="Filter by status">
              {FILTERS.map(({ value, label }) => (
                <TabsTrigger key={value} value={value}>
                  {label}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        )}
      </div>
      <Table>
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            <TableHead>Title</TableHead>
            {isPosts && <TableHead>Status</TableHead>}
            <TableHead className="hidden md:table-cell">Category</TableHead>
            <TableHead className="hidden sm:table-cell">Created</TableHead>
            <TableHead className="w-14">
              <span className="sr-only">Actions</span>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {shown.map((row) => (
            <TableRow key={row.id}>
              <TableCell className="py-3">
                <div className="flex items-center gap-4">
                  <Thumbnail
                    src={row.image}
                    title={row.title}
                    className="hidden sm:grid"
                  />
                  <div className="min-w-0">
                    <Link
                      href={row.editHref}
                      className="line-clamp-2 font-medium underline-offset-4 hover:underline"
                    >
                      {row.title}
                    </Link>
                    <span className="line-clamp-1 break-all text-xs text-muted-foreground">
                      {row.slug}
                    </span>
                  </div>
                </div>
              </TableCell>
              {isPosts && (
                <TableCell className="py-3">
                  <StatusBadge status={row.status!} />
                </TableCell>
              )}
              <TableCell className="hidden py-3 text-muted-foreground md:table-cell">
                {row.category ?? "—"}
              </TableCell>
              <TableCell className="hidden whitespace-nowrap py-3 tabular-nums text-muted-foreground sm:table-cell">
                {row.date}
              </TableCell>
              <TableCell className="py-3 pl-0 text-right">
                <RowActions
                  title={row.title}
                  editHref={row.editHref}
                  viewHref={row.viewHref}
                  deleteUrl={row.deleteUrl}
                />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      {!shown.length && (
        <p className="px-6 py-16 text-center text-sm text-muted-foreground">
          No {kind}s match.
        </p>
      )}
    </Card>
  );
}
