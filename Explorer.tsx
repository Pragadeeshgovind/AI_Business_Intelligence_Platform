import { Button } from "@/components/ui/button";
import { QueryErrorState } from "@/components/QueryErrorState";
import { dateLabel, formatCurrency, formatNumber, metricLabel } from "@/lib/bi";
import { trpc } from "@/lib/trpc";
import { ChevronLeft, ChevronRight, Download, Search, SlidersHorizontal } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const metrics = ["revenue", "users", "conversions", "performance"] as const;
type Metric = (typeof metrics)[number];
type Sort = "newest" | "oldest" | "valueHigh" | "valueLow";

export default function Explorer() {
  const [range, setRange] = useState<"7d" | "30d" | "90d">("30d");
  const [active, setActive] = useState<Metric[]>([]);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState<Sort>("newest");
  const [page, setPage] = useState(1);
  const queryInput = { range, metricTypes: active, search, sort, page, pageSize: 12 };
  const query = trpc.bi.explorer.list.useQuery(queryInput);
  const exportAll = trpc.bi.explorer.list.useQuery({ ...queryInput, page: 1, pageSize: 50 }, { enabled: false });
  const resetPage = () => setPage(1);

  const toggleMetric = (metric: Metric) => {
    setActive((values) => values.includes(metric) ? values.filter((value) => value !== metric) : [...values, metric]);
    resetPage();
  };
  const download = async () => {
    const result = await exportAll.refetch();
    if (result.error) { toast.error("CSV export could not be prepared. Please try again."); return; }
    if (!result.data?.rows.length) { toast.error("No records match the selected filters."); return; }
    const csv = ["Date,Metric,Value,Target,Variance", ...result.data.rows.map((row) => `${new Date(row.recordedAt).toISOString().slice(0, 10)},${row.metricType},${row.value},${row.targetValue},${row.value - row.targetValue}`)].join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    const link = document.createElement("a");
    link.href = url; link.download = `signaliq-data-${range}.csv`; link.click();
    URL.revokeObjectURL(url);
    toast.success("CSV export downloaded.");
  };

  return <div className="mx-auto max-w-[1600px] space-y-6">
    <section className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
      <div><p className="text-xs font-bold tracking-[.18em] text-[#61e6b8]">INTERACTIVE DATA EXPLORER</p><h1 className="mt-2 text-3xl font-extrabold tracking-tight text-white">Explore the underlying signal.</h1><p className="mt-2 text-sm text-slate-400">Filter, sort, inspect, and export the operating records behind your dashboard.</p></div>
      <Button disabled={exportAll.isFetching} onClick={download} className="bg-[#61e6b8] font-bold text-[#07120f] hover:bg-[#91f0d0]"><Download className="mr-2 h-4 w-4" />{exportAll.isFetching ? "Preparing…" : "Export CSV"}</Button>
    </section>
    <section className="panel rounded-2xl p-4 sm:p-5">
      <div className="grid gap-4 xl:grid-cols-[1fr_auto_auto]"><div className="flex items-center gap-2 rounded-xl border border-white/10 bg-black/15 px-3"><Search className="h-4 w-4 text-slate-500"/><input value={search} onChange={(event) => { setSearch(event.target.value); resetPage(); }} placeholder="Search metrics…" className="h-10 w-full bg-transparent text-sm text-slate-100 outline-none placeholder:text-slate-600"/></div><select value={range} onChange={(event) => { setRange(event.target.value as typeof range); resetPage(); }} className="h-10 rounded-xl border border-white/10 bg-[#121b29] px-3 text-sm font-semibold text-slate-200 outline-none"><option value="7d">Last 7 days</option><option value="30d">Last 30 days</option><option value="90d">Last 90 days</option></select><select value={sort} onChange={(event) => { setSort(event.target.value as Sort); resetPage(); }} className="h-10 rounded-xl border border-white/10 bg-[#121b29] px-3 text-sm font-semibold text-slate-200 outline-none"><option value="newest">Newest first</option><option value="oldest">Oldest first</option><option value="valueHigh">Value: high to low</option><option value="valueLow">Value: low to high</option></select></div>
      <div className="mt-4 flex flex-wrap items-center gap-2"><span className="mr-1 flex items-center gap-1 text-xs font-bold text-slate-500"><SlidersHorizontal className="h-3.5 w-3.5"/>METRICS</span>{metrics.map((metric) => <button key={metric} onClick={() => toggleMetric(metric)} className={`rounded-lg border px-3 py-1.5 text-xs font-bold capitalize ${active.includes(metric) ? "border-[#61e6b8]/40 bg-[#61e6b8]/12 text-[#8df0ce]" : "border-white/10 text-slate-500 hover:text-white"}`}>{metricLabel[metric]}</button>)}{active.length > 0 && <button onClick={() => { setActive([]); resetPage(); }} className="px-2 text-xs font-bold text-slate-500 hover:text-white">Clear</button>}</div>
    </section>
    {query.isError ? <QueryErrorState title="Explorer records are unavailable." detail="The filtered metric records could not be loaded." onRetry={() => query.refetch()} /> : <DataTable loading={query.isLoading} rows={query.data?.rows ?? []} total={query.data?.total ?? 0} page={page} pageCount={query.data?.pageCount ?? 1} onPrevious={() => setPage((value) => value - 1)} onNext={() => setPage((value) => value + 1)} />}
  </div>;
}

function DataTable({ loading, rows, total, page, pageCount, onPrevious, onNext }: { loading: boolean; rows: { id: number; recordedAt: Date; metricType: Metric; value: number; targetValue: number }[]; total: number; page: number; pageCount: number; onPrevious: () => void; onNext: () => void }) {
  return <section className="panel overflow-hidden rounded-2xl"><div className="overflow-x-auto scrollbar-thin"><table className="w-full min-w-[720px] text-left"><thead className="border-b border-white/8 bg-white/[.025]"><tr>{["Date", "Metric", "Value", "Target", "Variance", "Status"].map((heading) => <th key={heading} className="px-5 py-4 text-[10px] font-bold tracking-[.13em] text-slate-500">{heading}</th>)}</tr></thead><tbody>{loading ? Array.from({ length: 7 }).map((_, index) => <tr key={index} className="border-b border-white/6"><td colSpan={6} className="px-5 py-5"><div className="h-4 w-full animate-pulse rounded bg-white/6"/></td></tr>) : rows.length ? rows.map((row) => <ExplorerRow key={row.id} row={row}/>) : <tr><td colSpan={6} className="px-5 py-16 text-center text-sm text-slate-500">No records match these filters.</td></tr>}</tbody></table></div><div className="flex flex-col gap-3 border-t border-white/8 px-5 py-4 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between"><span>{total} matching records</span><div className="flex items-center gap-2"><button disabled={page <= 1} onClick={onPrevious} className="grid h-8 w-8 place-items-center rounded-lg border border-white/10 disabled:opacity-30"><ChevronLeft size={15}/></button><span className="font-mono">{page} / {pageCount}</span><button disabled={page >= pageCount} onClick={onNext} className="grid h-8 w-8 place-items-center rounded-lg border border-white/10 disabled:opacity-30"><ChevronRight size={15}/></button></div></div></section>;
}

function ExplorerRow({ row }: { row: { recordedAt: Date; metricType: Metric; value: number; targetValue: number } }) {
  const variance = row.value - row.targetValue;
  const pass = variance >= 0;
  const display = (value: number) => row.metricType === "revenue" ? formatCurrency(value) : row.metricType === "performance" ? `${value}/100` : formatNumber(value);
  return <tr className="border-b border-white/6 transition-colors hover:bg-white/[.025]"><td className="px-5 py-4 text-sm text-slate-300">{dateLabel(row.recordedAt, false)}</td><td className="px-5 py-4"><span className="rounded-full bg-white/6 px-2.5 py-1 text-xs font-bold capitalize text-slate-300">{metricLabel[row.metricType]}</span></td><td className="px-5 py-4 font-mono text-sm font-bold text-white">{display(row.value)}</td><td className="px-5 py-4 font-mono text-sm text-slate-400">{display(row.targetValue)}</td><td className={`px-5 py-4 font-mono text-sm font-bold ${pass ? "text-[#8df0ce]" : "text-rose-300"}`}>{pass ? "+" : ""}{display(variance)}</td><td className="px-5 py-4"><span className={`inline-flex items-center gap-1.5 text-xs font-bold ${pass ? "text-[#8df0ce]" : "text-amber-300"}`}><span className={`h-1.5 w-1.5 rounded-full ${pass ? "bg-[#61e6b8]" : "bg-amber-300"}`}/>{pass ? "On target" : "Watch"}</span></td></tr>;
}
