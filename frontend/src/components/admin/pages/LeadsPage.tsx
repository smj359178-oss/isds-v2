"use client";

import { useMemo, useState } from "react";
import { Download, Mail, Phone, Search, Trash2 } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { cx, toFa } from "@/lib/persian";
import type { CmsLead, LeadStatus } from "@/lib/cms-store";
import { useAdmin } from "../context";

/* ===========================================================================
   صندوق پیام‌های تماس و سرنخ‌های بازاریابی — LeadsPage
   فیلتر وضعیت، تغییر وضعیت پیگیری و خروجی CSV برای تیم فروش و بازاریابی
   =========================================================================== */

const STATUS_LABEL: Record<LeadStatus, string> = {
  NEW: "جدید",
  READ: "خوانده‌شده",
  REPLIED: "پاسخ‌داده‌شده",
  ARCHIVED: "آرشیو",
};

const STATUS_BADGE: Record<LeadStatus, string> = {
  NEW: "badge-orange",
  READ: "badge-blue",
  REPLIED: "badge-green",
  ARCHIVED: "badge-amber",
};

export function LeadsPage() {
  const { state, updateState } = useAdmin();
  const [statusFilter, setStatusFilter] = useState<"ALL" | LeadStatus>("ALL");
  const [query, setQuery] = useState("");

  const leads = useMemo(() => {
    const q = query.trim().toLowerCase();
    return state.leads.filter((l) => {
      if (statusFilter !== "ALL" && l.status !== statusFilter) return false;
      if (!q) return true;
      return (
        l.name.toLowerCase().includes(q) ||
        l.email.toLowerCase().includes(q) ||
        l.subject.toLowerCase().includes(q) ||
        l.message.toLowerCase().includes(q)
      );
    });
  }, [state.leads, statusFilter, query]);

  const setLeadStatus = (id: string, status: LeadStatus) => {
    updateState((prev) => ({
      ...prev,
      leads: prev.leads.map((l) => (l.id === id ? { ...l, status } : l)),
    }));
  };

  const exportCsv = () => {
    const header = ["نام", "ایمیل", "تلفن", "موضوع", "وضعیت", "تاریخ", "پیام"];
    const rows = state.leads.map((l) => [
      l.name,
      l.email,
      l.phone,
      l.subject,
      STATUS_LABEL[l.status],
      l.createdAt,
      l.message.replace(/\n/g, " "),
    ]);
    const csv =
      "\uFEFF" +
      [header, ...rows]
        .map((r) => r.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(","))
        .join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "isds-leads.csv";
    a.click();
    URL.revokeObjectURL(url);
    toast({ title: "خروجی اکسل آماده شد", description: "فایل isds-leads.csv دانلود شد." });
  };

  return (
    <div className="flex flex-col gap-5">
      <div className="surface-card flex flex-wrap items-center gap-3 p-4">
        <div className="flex flex-wrap items-center gap-1.5">
          {(["ALL", "NEW", "READ", "REPLIED", "ARCHIVED"] as const).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setStatusFilter(s)}
              className={cx(
                "h-9 cursor-pointer rounded-xl px-3 text-xs font-bold transition-colors",
                statusFilter === s
                  ? "bg-navy text-white"
                  : "border border-border bg-paper text-slate hover:text-navy"
              )}
            >
              {s === "ALL" ? `همه (${toFa(state.leads.length)})` : STATUS_LABEL[s]}
            </button>
          ))}
        </div>

        <div className="ms-auto flex flex-wrap items-center gap-2">
          <div className="flex h-10 w-56 items-center gap-2 rounded-xl border border-border bg-paper px-3">
            <Search className="h-4 w-4 shrink-0 text-slate" aria-hidden="true" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="جست‌وجوی پیام…"
              aria-label="جست‌وجوی پیام"
              className="h-full w-full bg-transparent text-xs text-navy outline-none"
            />
          </div>
          <button
            type="button"
            onClick={exportCsv}
            className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-xl border border-isds/30 bg-isds/5 px-3.5 text-xs font-bold text-isds hover:bg-isds/10"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            خروجی CSV
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        {leads.map((lead: CmsLead) => (
          <div key={lead.id} className="surface-card p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-sm font-extrabold text-navy">{lead.name}</h3>
                  <span className={cx("badge-status", STATUS_BADGE[lead.status])}>
                    {STATUS_LABEL[lead.status]}
                  </span>
                </div>
                <p className="mt-1 text-xs font-bold text-isds">{lead.subject}</p>
              </div>
              <span className="text-xs text-slate">{lead.createdAt}</span>
            </div>

            <p className="mt-3 rounded-xl bg-paper p-3.5 text-xs leading-6 text-graphite">
              {lead.message}
            </p>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-3 text-xs text-slate">
                <a
                  href={`mailto:${lead.email}`}
                  dir="ltr"
                  className="font-latin inline-flex items-center gap-1.5 font-semibold text-navy hover:text-isds"
                >
                  <Mail className="h-3.5 w-3.5 text-isds" aria-hidden="true" />
                  {lead.email}
                </a>
                {lead.phone ? (
                  <a
                    href={`tel:${lead.phone}`}
                    dir="ltr"
                    className="font-latin inline-flex items-center gap-1.5 font-semibold text-navy hover:text-isds"
                  >
                    <Phone className="h-3.5 w-3.5 text-isds" aria-hidden="true" />
                    {toFa(lead.phone)}
                  </a>
                ) : null}
              </div>

              <div className="flex items-center gap-2">
                <select
                  aria-label={`تغییر وضعیت پیام ${lead.name}`}
                  value={lead.status}
                  onChange={(e) => setLeadStatus(lead.id, e.target.value as LeadStatus)}
                  className="h-8 rounded-lg border border-border bg-paper px-2.5 py-0 text-xs font-bold leading-normal text-navy outline-none focus:border-isds"
                >
                  {(Object.keys(STATUS_LABEL) as LeadStatus[]).map((st) => (
                    <option key={st} value={st}>
                      {STATUS_LABEL[st]}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={() => {
                    if (!window.confirm(`آیا از حذف پیام ${lead.name} مطمئن هستید؟`)) return;
                    updateState((prev) => ({
                      ...prev,
                      leads: prev.leads.filter((l) => l.id !== lead.id),
                    }));
                    toast({ title: "حذف شد", description: `پیام ${lead.name} حذف گردید.` });
                  }}
                  aria-label={`حذف پیام ${lead.name}`}
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-border text-destructive hover:bg-destructive/10"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        ))}

        {leads.length === 0 ? (
          <div className="surface-card py-14 text-center text-sm text-slate">
            پیامی در این دسته‌بندی وجود ندارد.
          </div>
        ) : null}
      </div>
    </div>
  );
}
