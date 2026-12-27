import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { startLogin } from "@/const";
import { ArrowRight, BarChart3, CheckCircle2, LockKeyhole, Sparkles, Target } from "lucide-react";
import { useLocation } from "wouter";

const benefits = [
  "Live operating intelligence across your core KPIs",
  "AI-guided analysis grounded in your workspace data",
  "Role-aware access for analysts and administrators",
];

export default function Login() {
  const { user, loading } = useAuth();
  const [, setLocation] = useLocation();

  return (
    <main className="grid-noise relative min-h-screen overflow-hidden bg-[#080b12] text-white">
      <div className="pointer-events-none absolute -left-40 top-[-10rem] h-[34rem] w-[34rem] rounded-full bg-[#61e6b8]/10 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-48 right-[-10rem] h-[34rem] w-[34rem] rounded-full bg-[#7c8cff]/10 blur-[130px]" />

      <div className="relative mx-auto grid min-h-screen max-w-7xl lg:grid-cols-[1.05fr_.95fr]">
        <section className="flex flex-col px-6 py-7 sm:px-10 lg:px-16 lg:py-10">
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#61e6b8] text-[#08110e] shadow-[0_10px_30px_rgba(97,230,184,.18)]"><Sparkles size={20} strokeWidth={2.6} /></span>
            <span className="leading-tight"><span className="block text-base font-extrabold tracking-tight">SignalIQ</span><span className="block text-[10px] font-semibold tracking-[.19em] text-slate-500">DECISION INTELLIGENCE</span></span>
          </div>

          <div className="my-auto max-w-xl py-14 lg:py-0">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#61e6b8]/20 bg-[#61e6b8]/8 px-3 py-1.5 text-xs font-bold text-[#91f0d0]"><span className="status-dot" />PRIVATE BUSINESS WORKSPACE</div>
            <h1 className="text-4xl font-extrabold leading-[1.02] tracking-[-.045em] text-white sm:text-5xl lg:text-6xl">Operate from evidence. <span className="text-[#61e6b8]">Decide with confidence.</span></h1>
            <p className="mt-6 max-w-lg text-base leading-7 text-slate-400">SignalIQ turns operating metrics into a focused view of performance, risk, and next-best actions—built for business teams who need clarity before commitment.</p>
            <div className="mt-9 space-y-3">{benefits.map((benefit) => <div key={benefit} className="flex items-center gap-3 text-sm font-medium text-slate-300"><CheckCircle2 className="h-4 w-4 shrink-0 text-[#61e6b8]" />{benefit}</div>)}</div>
          </div>

          <p className="text-xs text-slate-600">Protected through Manus OAuth. Your workspace activity remains access controlled.</p>
        </section>

        <section className="flex items-center border-t border-white/8 bg-white/[.025] px-6 py-12 sm:px-10 lg:border-l lg:border-t-0 lg:px-16">
          <div className="panel rise-in w-full max-w-md rounded-[1.75rem] p-7 sm:p-9">
            <div className="flex items-start justify-between"><div className="grid h-12 w-12 place-items-center rounded-2xl bg-[#61e6b8]/12 text-[#61e6b8]"><LockKeyhole size={21} /></div><span className="rounded-full border border-white/10 bg-white/[.035] px-3 py-1.5 text-[10px] font-bold tracking-[.15em] text-slate-400">SECURE ACCESS</span></div>
            <p className="mt-8 text-xs font-bold tracking-[.2em] text-[#61e6b8]">WELCOME TO SIGNALIQ</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white">Sign in to your workspace.</h2>
            <p className="mt-3 text-sm leading-6 text-slate-400">{user ? "Your protected Manus session is active. Return to the workspace whenever you are ready." : "Use your Manus account to access the analytics, decisions, and reports assigned to your role."}</p>
            <Button disabled={loading} onClick={() => user ? setLocation("/") : startLogin()} className="mt-8 h-12 w-full bg-[#61e6b8] text-sm font-extrabold text-[#07120f] shadow-[0_12px_28px_rgba(97,230,184,.14)] hover:bg-[#91f0d0]"><Sparkles className="mr-2 h-4 w-4" />{loading ? "Checking secure session…" : user ? "Open live workspace" : "Continue with Manus"}<ArrowRight className="ml-2 h-4 w-4" /></Button>
            <div className="mt-7 grid grid-cols-2 gap-3 border-t border-white/8 pt-6"><div className="rounded-xl border border-white/8 bg-black/10 p-3"><BarChart3 className="h-4 w-4 text-[#61e6b8]" /><p className="mt-2 text-[11px] font-bold text-slate-200">Visual intelligence</p><p className="mt-1 text-[10px] leading-4 text-slate-500">Live KPI signals and trend context.</p></div><div className="rounded-xl border border-white/8 bg-black/10 p-3"><Target className="h-4 w-4 text-[#ffb86b]" /><p className="mt-2 text-[11px] font-bold text-slate-200">Decision ready</p><p className="mt-1 text-[10px] leading-4 text-slate-500">Model outcomes before making the move.</p></div></div>
          </div>
        </section>
      </div>
    </main>
  );
}
