"use client";

import { useEffect } from "react";
import {
  BookOpen,
  Code2,
  FolderClosed,
  Grid2x2,
  Home,
  Moon,
  Plus,
  Sun,
  Upload,
  UserRound,
  Users,
} from "lucide-react";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command";
import { useSoocoo } from "./context";

/* ===========================================================================
   سکو — پالت فرمان (Command Palette)
   جست‌وجوی سراسری صفحات و کنش‌ها با Ctrl+K
   =========================================================================== */

export function CommandPalette() {
  const { go, toggleTheme, openCreate, openMembers, paletteOpen, setPaletteOpen } = useSoocoo();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen(true);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [setPaletteOpen]);

  const run = (fn: () => void) => () => {
    fn();
    setPaletteOpen(false);
  };

  return (
    <CommandDialog
      open={paletteOpen}
      onOpenChange={setPaletteOpen}
      className="overflow-hidden rounded-2xl border-sc-border! bg-sc-surface! text-sc-text! shadow-[var(--sc-shadow-pop)]! [&>button]:left-3.5 [&>button]:right-auto [&>button]:top-3.5 [&_[cmdk-root]]:bg-transparent! [&_[cmdk-root]]:text-sc-text [&_[cmdk-input-wrapper]]:bg-transparent [&_[cmdk-input-wrapper]]:pe-10 [&_[cmdk-input]]:bg-transparent [&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:text-[11px] [&_[cmdk-group-heading]]:font-bold [&_[cmdk-group-heading]]:text-sc-text-3 [&_[cmdk-item]]:text-sc-text-2 [&_[cmdk-item][data-selected=true]]:bg-sc-primary-soft [&_[cmdk-item][data-selected=true]]:text-sc-text"
    >
      <CommandInput
        placeholder="جست‌وجوی صفحه یا دستور…"
        className="h-12 border-b border-sc-border text-sm"
      />
      <CommandList className="max-h-80 p-1.5">
        <CommandEmpty className="py-8 text-center text-[13px] text-sc-text-3">
          نتیجه‌ای پیدا نشد.
        </CommandEmpty>
        <CommandGroup heading="پیمایش">
          <CommandItem onSelect={run(() => go("home"))} className="cursor-pointer gap-2.5 rounded-lg text-[13.5px] font-semibold text-sc-text-2 data-[selected=true]:bg-sc-primary-soft data-[selected=true]:text-sc-text">
            <Home className="h-4 w-4" /> خانه
          </CommandItem>
          <CommandItem onSelect={run(() => go("drive"))} className="cursor-pointer gap-2.5 rounded-lg text-[13.5px] font-semibold text-sc-text-2 data-[selected=true]:bg-sc-primary-soft data-[selected=true]:text-sc-text">
            <FolderClosed className="h-4 w-4" /> درایو من
          </CommandItem>
          <CommandItem onSelect={run(() => go("knowledge"))} className="cursor-pointer gap-2.5 rounded-lg text-[13.5px] font-semibold text-sc-text-2 data-[selected=true]:bg-sc-primary-soft data-[selected=true]:text-sc-text">
            <BookOpen className="h-4 w-4" /> دانش
          </CommandItem>
          <CommandItem onSelect={run(() => go("code"))} className="cursor-pointer gap-2.5 rounded-lg text-[13.5px] font-semibold text-sc-text-2 data-[selected=true]:bg-sc-primary-soft data-[selected=true]:text-sc-text">
            <Code2 className="h-4 w-4" /> محیط برنامه‌نویسی
          </CommandItem>
          <CommandItem onSelect={run(() => go("studio"))} className="cursor-pointer gap-2.5 rounded-lg text-[13.5px] font-semibold text-sc-text-2 data-[selected=true]:bg-sc-primary-soft data-[selected=true]:text-sc-text">
            <Grid2x2 className="h-4 w-4" /> استودیو
          </CommandItem>
          <CommandItem onSelect={run(() => go("account"))} className="cursor-pointer gap-2.5 rounded-lg text-[13.5px] font-semibold text-sc-text-2 data-[selected=true]:bg-sc-primary-soft data-[selected=true]:text-sc-text">
            <UserRound className="h-4 w-4" /> حساب کاربری
          </CommandItem>
        </CommandGroup>
        <CommandSeparator className="bg-sc-border" />
        <CommandGroup heading="کنش‌های سریع">
          <CommandItem onSelect={run(openCreate)} className="cursor-pointer gap-2.5 rounded-lg text-[13.5px] font-semibold text-sc-text-2 data-[selected=true]:bg-sc-primary-soft data-[selected=true]:text-sc-text">
            <Plus className="h-4 w-4" /> ایجاد برنامه جدید در استودیو
          </CommandItem>
          <CommandItem onSelect={run(() => go("drive"))} className="cursor-pointer gap-2.5 rounded-lg text-[13.5px] font-semibold text-sc-text-2 data-[selected=true]:bg-sc-primary-soft data-[selected=true]:text-sc-text">
            <Upload className="h-4 w-4" /> بارگذاری فایل در درایو
          </CommandItem>
          <CommandItem onSelect={run(openMembers)} className="cursor-pointer gap-2.5 rounded-lg text-[13.5px] font-semibold text-sc-text-2 data-[selected=true]:bg-sc-primary-soft data-[selected=true]:text-sc-text">
            <Users className="h-4 w-4" /> مدیریت اعضای فضای کاری
          </CommandItem>
          <CommandItem onSelect={run(toggleTheme)} className="cursor-pointer gap-2.5 rounded-lg text-[13.5px] font-semibold text-sc-text-2 data-[selected=true]:bg-sc-primary-soft data-[selected=true]:text-sc-text">
            <Sun className="h-4 w-4 dark:hidden" />
            <Moon className="hidden h-4 w-4 dark:inline" />
            تغییر تم روشن/تیره
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}
