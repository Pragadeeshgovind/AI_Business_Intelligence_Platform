import { useAuth } from "@/_core/hooks/useAuth";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { useIsMobile } from "@/hooks/useMobile";
import Login from "@/pages/Login";
import { Activity, BellRing, Bot, ChevronLeft, Database, FileBarChart, LayoutDashboard, LogOut, Menu, PanelLeftClose, PanelLeftOpen, Settings, SlidersHorizontal, Sparkles, Table2 } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useLocation } from "wouter";

type NavItem = { label: string; path: string; icon: typeof LayoutDashboard; adminOnly?: boolean };
const items: NavItem[] = [
  { label: "Overview", path: "/", icon: LayoutDashboard },
  { label: "Data Explorer", path: "/explorer", icon: Table2 },
  { label: "AI Insights", path: "/insights", icon: Bot },
  { label: "Decision Lab", path: "/scenario", icon: SlidersHorizontal },
  { label: "Alerts", path: "/alerts", icon: BellRing },
  { label: "Reports", path: "/reports", icon: FileBarChart },
  { label: "Admin Console", path: "/admin", icon: Database, adminOnly: true },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { loading, user, logout } = useAuth();
  const [location, setLocation] = useLocation();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const mobile = useIsMobile();
  useEffect(() => {
    if (!loading && !user && location !== "/login") setLocation("/login");
  }, [loading, location, setLocation, user]);
  if (loading) return <LoadingGate />;
  if (!user) return <Login />;
  const visibleItems = items.filter((item) => !item.adminOnly || user.role === "admin");
  const initials = (user.name || "A").split(" ").map((part) => part[0]).join("").slice(0, 2).toUpperCase();
  const sidebarOpen = !mobile || mobileOpen;

  return <div className="app-canvas flex min-h-screen">
    {mobile && mobileOpen && <button aria-label="Close navigation" onClick={() => setMobileOpen(false)} className="fixed inset-0 z-30 bg-black/65 backdrop-blur-sm" />}
    <aside className={`fixed inset-y-0 left-0 z-40 flex flex-col border-r border-white/8 bg-[#0a101a]/95 px-3 py-4 backdrop-blur-xl transition-[width,transform] duration-200 ${collapsed ? "w-[78px]" : "w-[258px]"} ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} ${mobile ? "shadow-2xl" : ""}`}>
      <div className="flex h-11 items-center justify-between px-1">
        <Link href="/" className="flex items-center gap-3 overflow-hidden" onClick={() => setMobileOpen(false)}>
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[#61e6b8] text-[#08110e]"><Sparkles size={18} strokeWidth={2.5} /></span>
          {!collapsed && <span className="leading-tight"><span className="block text-sm font-extrabold tracking-tight text-white">SignalIQ</span><span className="block text-[10px] font-medium tracking-[.18em] text-slate-500">DECISION INTELLIGENCE</span></span>}
        </Link>
        {!mobile && <button onClick={() => setCollapsed((value) => !value)} aria-label="Toggle sidebar" className="grid h-8 w-8 place-items-center rounded-lg text-slate-500 hover:bg-white/7 hover:text-white">{collapsed ? <PanelLeftOpen size={17} /> : <PanelLeftClose size={17} />}</button>}
      </div>
      <div className="mt-8 px-2"><p className={`mb-3 text-[10px] font-bold tracking-[.17em] text-slate-600 ${collapsed ? "text-center" : ""}`}>{collapsed ? "•" : "WORKSPACE"}</p>
        <nav className="space-y-1">{visibleItems.map((item) => { const active = location === item.path; const Icon = item.icon; return <Link key={item.path} href={item.path} onClick={() => setMobileOpen(false)} className={`group flex h-11 items-center gap-3 rounded-xl px-3 text-sm font-semibold transition-colors ${active ? "bg-[#61e6b8] text-[#07120f] shadow-[0_8px_24px_rgba(97,230,184,.12)]" : "text-slate-400 hover:bg-white/6 hover:text-white"}`}><Icon size={18} /><span className={collapsed ? "sr-only" : ""}>{item.label}</span></Link>; })}</nav>
      </div>
      <div className="mt-auto space-y-3">
        <Link href="/settings" onClick={() => setMobileOpen(false)} className={`flex h-11 items-center gap-3 rounded-xl px-3 text-sm font-semibold ${location === "/settings" ? "bg-white/10 text-white" : "text-slate-500 hover:bg-white/6 hover:text-white"}`}><Settings size={18} /><span className={collapsed ? "sr-only" : ""}>Settings</span></Link>
        <div className="border-t border-white/8 pt-3">
          <div className={`flex items-center gap-3 rounded-xl px-2 py-2 ${collapsed ? "justify-center" : ""}`}><Avatar className="h-9 w-9"><AvatarFallback className="bg-gradient-to-br from-indigo-400 to-cyan-300 text-xs font-extrabold text-[#0a101a]">{initials}</AvatarFallback></Avatar>{!collapsed && <div className="min-w-0 flex-1"><p className="truncate text-xs font-bold text-slate-100">{user.name || "Analyst"}</p><p className="mt-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#61e6b8]">{user.role}</p></div>} {!collapsed && <button aria-label="Sign out" onClick={logout} className="text-slate-500 hover:text-rose-300"><LogOut size={16} /></button>}</div>
        </div>
      </div>
    </aside>
    <div className={`flex min-w-0 flex-1 flex-col transition-[margin] duration-200 ${mobile ? "ml-0" : collapsed ? "ml-[78px]" : "ml-[258px]"}`}>
      <header className="sticky top-0 z-20 flex h-[72px] items-center justify-between border-b border-white/7 bg-[#080b12]/80 px-5 backdrop-blur-xl lg:px-8"><div className="flex items-center gap-3">{mobile && <button onClick={() => setMobileOpen(true)} aria-label="Open navigation" className="grid h-9 w-9 place-items-center rounded-lg border border-white/10 text-slate-300"><Menu size={18} /></button>}<div><p className="text-xs font-bold tracking-[.14em] text-slate-500">SIGNALIQ / {location === "/" ? "OVERVIEW" : location.slice(1).toUpperCase()}</p><div className="mt-1 flex items-center gap-2"><span className="status-dot" /><span className="text-xs font-medium text-slate-400">Live workspace</span></div></div></div><div className="hidden items-center gap-2 sm:flex"><span className="rounded-full border border-[#61e6b8]/20 bg-[#61e6b8]/8 px-3 py-1.5 text-xs font-bold text-[#8df0ce]"><Activity className="mr-1.5 inline-block h-3.5 w-3.5" />Systems normal</span><Link href="/alerts" className="grid h-9 w-9 place-items-center rounded-lg border border-white/10 text-slate-400 hover:text-white"><BellRing size={17} /></Link></div></header>
      <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
    </div>
  </div>;
}

function LoadingGate() { return <div className="grid-noise grid min-h-screen place-items-center bg-[#080b12] p-5"><div className="panel w-full max-w-md rounded-[1.5rem] p-8 text-center"><div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-[#61e6b8]/12 text-[#61e6b8]"><Sparkles className="animate-pulse" size={25} /></div><p className="mt-7 text-xs font-bold tracking-[.2em] text-[#61e6b8]">SIGNALIQ WORKSPACE</p><h1 className="mt-3 text-3xl font-extrabold tracking-tight text-white">Securing your workspace.</h1><p className="mt-4 text-sm leading-6 text-slate-400">Checking your protected session and preparing decision intelligence.</p><div className="mx-auto mt-7 h-1.5 w-40 overflow-hidden rounded-full bg-white/8"><span className="block h-full w-2/3 animate-pulse rounded-full bg-[#61e6b8]" /></div></div></div>; }
