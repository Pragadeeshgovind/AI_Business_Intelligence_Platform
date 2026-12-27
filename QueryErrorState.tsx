import { AlertTriangle, RefreshCw } from "lucide-react";

export function QueryErrorState({ title = "We couldn’t load this view.", detail = "Please check your connection and try again.", onRetry }: { title?: string; detail?: string; onRetry?: () => void }) {
  return <div className="panel grid min-h-[320px] place-items-center rounded-2xl p-8 text-center"><div className="max-w-sm"><span className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-rose-400/10 text-rose-300"><AlertTriangle size={21}/></span><h2 className="mt-5 text-lg font-bold text-white">{title}</h2><p className="mt-2 text-sm leading-6 text-slate-500">{detail}</p>{onRetry && <button onClick={onRetry} className="mx-auto mt-5 inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[.035] px-3 py-2 text-xs font-bold text-slate-300 transition-colors hover:bg-white/[.08] hover:text-white"><RefreshCw size={14}/>Try again</button>}</div></div>;
}
