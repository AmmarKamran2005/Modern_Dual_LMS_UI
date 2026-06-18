"use client";

import * as React from "react";
import { BookOpen, BookCopy, Clock, AlertTriangle, Plus } from "lucide-react";

import { PageHeader } from "@/components/shared/page-header";
import { StatCard } from "@/components/shared/stat-card";
import { DataTable, type Column } from "@/components/shared/data-table";
import { FilterSelect } from "@/components/shared/filter-select";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface Book {
  id: string;
  title: string;
  author: string;
  category: string;
  isbn: string;
  copies: number;
  available: number;
  status: "available" | "issued" | "low";
}

const categories = ["Science", "Mathematics", "Literature", "History", "Reference"];
const titles = [
  ["Concepts of Physics", "H.C. Verma", "Science"],
  ["Organic Chemistry", "Clayden", "Science"],
  ["Calculus", "Thomas", "Mathematics"],
  ["A Brief History of Time", "S. Hawking", "Science"],
  ["Pride and Prejudice", "Jane Austen", "Literature"],
  ["Pakistan: A History", "Ian Talbot", "History"],
  ["Oxford Dictionary", "Oxford", "Reference"],
  ["Fundamentals of Biology", "Campbell", "Science"],
  ["Linear Algebra", "Gilbert Strang", "Mathematics"],
  ["The Great Gatsby", "F. Scott Fitzgerald", "Literature"],
  ["World Atlas", "National Geographic", "Reference"],
  ["Discrete Mathematics", "Rosen", "Mathematics"],
];

const books: Book[] = titles.map(([title, author, category], i) => {
  const copies = 5 + (i % 8);
  const available = i % 4 === 0 ? 0 : Math.max(1, copies - (i % 5));
  return {
    id: `bk-${i + 1}`,
    title,
    author,
    category,
    isbn: `978-${(1000000000 + i * 731).toString().slice(0, 10)}`,
    copies,
    available,
    status: available === 0 ? "issued" : available <= 2 ? "low" : "available",
  };
});

export function LibraryView() {
  const [category, setCategory] = React.useState("all");
  const filtered = books.filter((b) => category === "all" || b.category === category);

  const stats = {
    titles: books.length,
    copies: books.reduce((s, b) => s + b.copies, 0),
    issued: books.reduce((s, b) => s + (b.copies - b.available), 0),
    overdue: 4,
  };

  const columns: Column<Book>[] = [
    {
      key: "title",
      header: "Book",
      sortValue: (b) => b.title,
      cell: (b) => (
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <BookOpen className="h-4 w-4" />
          </span>
          <div>
            <p className="font-medium">{b.title}</p>
            <p className="text-xs text-muted-foreground">{b.author}</p>
          </div>
        </div>
      ),
    },
    { key: "category", header: "Category", sortValue: (b) => b.category, cell: (b) => <Badge variant="secondary">{b.category}</Badge> },
    { key: "isbn", header: "ISBN", cell: (b) => <span className="text-xs text-muted-foreground">{b.isbn}</span> },
    {
      key: "available",
      header: "Available",
      sortValue: (b) => b.available,
      cell: (b) => <span className="tabular-nums">{b.available} / {b.copies}</span>,
    },
    {
      key: "status",
      header: "Status",
      sortValue: (b) => b.status,
      cell: (b) => {
        const map = {
          available: { variant: "success" as const, label: "Available" },
          low: { variant: "warning" as const, label: "Low stock" },
          issued: { variant: "danger" as const, label: "All issued" },
        };
        const c = map[b.status];
        return <Badge variant={c.variant}>{c.label}</Badge>;
      },
    },
    {
      key: "action",
      header: "",
      cell: (b) => (
        <div onClick={(e) => e.stopPropagation()}>
          <Button size="sm" variant="outline" disabled={b.available === 0}>Issue</Button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeader title="Library" description="Catalog, issue & return books, and track fines.">
        <Button className="gap-2"><Plus className="h-4 w-4" /> Add Book</Button>
      </PageHeader>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard label="Titles" value={stats.titles.toString()} icon={BookOpen} intent="primary" />
        <StatCard label="Total Copies" value={stats.copies.toString()} icon={BookCopy} intent="info" />
        <StatCard label="Issued" value={stats.issued.toString()} icon={Clock} intent="warning" />
        <StatCard label="Overdue" value={stats.overdue.toString()} icon={AlertTriangle} intent="danger" />
      </div>

      <DataTable
        data={filtered}
        columns={columns}
        getRowId={(b) => b.id}
        searchAccessor={(b) => `${b.title} ${b.author} ${b.isbn}`}
        searchPlaceholder="Search by title, author, ISBN…"
        selectable={false}
        toolbar={
          <FilterSelect
            label="Category"
            value={category}
            onChange={setCategory}
            options={categories.map((c) => ({ label: c, value: c }))}
          />
        }
      />
    </div>
  );
}
