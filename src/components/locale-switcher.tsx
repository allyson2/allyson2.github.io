 "use client";
import {useLocale} from "next-intl";
import {usePathname, useRouter} from "@/i18n/navigation";
const labels: Record<string,string> = {pt:"PT",es:"ES",en:"EN",qu:"QU"};
export function LocaleSwitcher() {
  const locale=useLocale(); const pathname=usePathname(); const router=useRouter();
  return <select aria-label="Language" value={locale} onChange={e=>router.replace(pathname,{locale:e.target.value as "pt"|"es"|"en"|"qu"})} className="bg-transparent text-sm font-bold outline-none cursor-pointer">
    {Object.entries(labels).map(([key,label])=><option key={key} value={key}>{label}</option>)}
  </select>;
}
