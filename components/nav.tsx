import Link from "next/link";

const items = [
  ["Dashboard", "/doctor"],
  ["Create Request", "/create-request"],
  ["QR Code", "/qr"],
  ["Lab Dashboard", "/lab"],
  ["Sample Details", "/sample-details"],
  ["Alerts", "/alerts"],
  ["Administration", "/administration"],
];

export function AppNav() {
  return (
    <aside className="w-full lg:w-64 shrink-0 rounded-xl border bg-white p-4 shadow-sm">
      <div className="mb-6 text-lg font-bold text-blue-700">Watheeq | وثيق</div>
      <p className="mb-4 text-xs text-slate-500">Role-based sample journey demo</p>
      <nav className="space-y-2">
        {items.map(([label, href]) => (
          <Link key={href} href={href} className="block rounded-md px-3 py-2 text-sm hover:bg-slate-100">
            {label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
