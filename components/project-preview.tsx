import { BarChart3, CircleAlert, PackageCheck, ShoppingCart, Wifi, WifiOff } from "lucide-react";
import { cn } from "@/lib/utils";

export function ProjectPreview({
  type,
  label,
  className,
}: {
  type: "kanban" | "monitor" | "pos";
  label: string;
  className?: string;
}) {
  return (
    <figure className={cn("overflow-hidden rounded-2xl border border-line bg-paper shadow-card", className)}>
      <figcaption className="flex items-center justify-between border-b border-line bg-muted/70 px-4 py-2 font-mono text-[11px] text-ink/60">
        <span className="flex gap-1.5" aria-hidden><i className="size-2 rounded-full bg-ink/20" /><i className="size-2 rounded-full bg-ink/20" /><i className="size-2 rounded-full bg-ink/20" /></span>
        {label}
      </figcaption>
      {type === "kanban" && <Kanban />}
      {type === "monitor" && <Monitor />}
      {type === "pos" && <Pos />}
    </figure>
  );
}

function Kanban() {
  return (
    <div className="grid h-52 grid-cols-3 gap-3 bg-[#eef2ec] p-4 text-left text-slate-900" dir="ltr">
      {[
        ["Backlog", "Define empty state", "Audit keyboard flow"],
        ["In progress", "Sync socket events", "Queue offline edit"],
        ["Done", "Map task schema", "Add error boundary"],
      ].map(([title, ...tasks], index) => (
        <div key={title} className="min-w-0 rounded-xl bg-white/80 p-2">
          <div className="mb-3 flex items-center justify-between text-[10px] font-bold"><span>{title}</span><span className="rounded-full bg-slate-100 px-1.5">{tasks.length}</span></div>
          {tasks.map((task, i) => <div key={task} className="mb-2 rounded-lg border border-slate-200 bg-white p-2 text-[9px] shadow-sm"><span className={cn("mb-1 block h-1 w-8 rounded", index === 1 ? "bg-amber-400" : index === 2 ? "bg-emerald-500" : "bg-blue-400")} />{task}<span className="mt-2 block text-[8px] text-slate-400">TF-{index}{i + 2}</span></div>)}
        </div>
      ))}
    </div>
  );
}

function Monitor() {
  const rows = [["SG-2841", "Critical", "Unusual routing"], ["SG-2839", "High", "Velocity threshold"], ["SG-2833", "Medium", "Location mismatch"], ["SG-2828", "High", "Repeated attempts"]];
  return (
    <div className="h-52 bg-slate-950 p-4 text-left text-slate-100" dir="ltr">
      <div className="mb-3 flex items-center justify-between"><div><p className="text-[9px] text-slate-400">Signal review</p><p className="text-sm font-semibold">Investigation queue</p></div><span className="flex items-center gap-1 rounded-full bg-red-500/15 px-2 py-1 text-[8px] text-red-300"><CircleAlert className="size-3" /> 3 new</span></div>
      <div className="grid grid-cols-[1fr_1.5fr] gap-3">
        <div className="rounded-lg border border-slate-800 bg-slate-900 p-3"><BarChart3 className="mb-2 size-4 text-cyan-400" /><div className="flex h-14 items-end gap-1">{[35, 68, 45, 80, 52, 92, 65].map((h, i) => <i key={i} className="flex-1 rounded-t bg-cyan-400/70" style={{ height: `${h}%` }} />)}</div><p className="mt-2 text-[8px] text-slate-400">Alert volume · 24h</p></div>
        <div className="overflow-hidden rounded-lg border border-slate-800">{rows.map(([id, severity, reason]) => <div key={id} className="grid grid-cols-[.7fr_.6fr_1.3fr] gap-1 border-b border-slate-800 px-2 py-2 text-[8px] last:border-0"><span>{id}</span><span className={severity === "Critical" ? "text-red-300" : severity === "High" ? "text-amber-300" : "text-cyan-300"}>{severity}</span><span className="truncate text-slate-400">{reason}</span></div>)}</div>
      </div>
    </div>
  );
}

function Pos() {
  return (
    <div className="grid h-52 grid-cols-[1.25fr_.75fr] bg-[#f3efe7] text-left text-stone-900" dir="ltr">
      <div className="p-4"><div className="mb-3 flex items-center justify-between"><strong className="text-xs">New sale</strong><span className="flex items-center gap-1 text-[8px] text-amber-700"><WifiOff className="size-3" /> Offline</span></div><div className="grid grid-cols-2 gap-2">{["Coffee", "Olive oil", "Dates", "Soap"].map((item, i) => <div key={item} className="rounded-lg border border-stone-200 bg-white p-2"><PackageCheck className="mb-2 size-4 text-emerald-700" /><p className="text-[9px] font-semibold">{item}</p><p className="text-[8px] text-stone-400">{[12, 8, 24, 16][i]} available</p></div>)}</div></div>
      <div className="border-l border-stone-200 bg-white p-3"><ShoppingCart className="mb-3 size-4" /><p className="mb-2 text-[9px] font-bold">Current order</p>{["Coffee × 2", "Dates × 1"].map((item) => <p key={item} className="border-b border-stone-100 py-2 text-[8px]">{item}</p>)}<div className="mt-3 flex justify-between text-[9px] font-bold"><span>Total</span><span>—</span></div><div className="mt-3 rounded-lg bg-emerald-700 py-2 text-center text-[8px] font-bold text-white">Save sale locally</div><p className="mt-2 flex items-center gap-1 text-[7px] text-stone-400"><Wifi className="size-2" /> Syncs when online</p></div>
    </div>
  );
}
