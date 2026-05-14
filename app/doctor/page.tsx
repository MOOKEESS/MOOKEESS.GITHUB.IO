import { AppNav } from "@/components/nav";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const samples = [
  { id: "WTH-2026-1045", mrn: "1045", type: "Liver Biopsy", test: "Histopathology", priority: "Critical", status: "Lab Notified", time: "10:20 AM" },
  { id: "WTH-2026-1046", mrn: "1046", type: "Blood Sample", test: "Blood Chemistry", priority: "Urgent", status: "Collected", time: "11:05 AM" },
  { id: "WTH-2026-1047", mrn: "1047", type: "Tumor Tissue", test: "Genetic Test", priority: "Normal", status: "Delayed", time: "9:40 AM" },
];

export default function DoctorDashboard() {return <div className="p-6 md:p-8 lg:flex gap-6"><AppNav/><main className="flex-1 space-y-5"><h1 className="text-2xl font-bold">Welcome, Dr. Sarah</h1><div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">{[["Active Samples",12],["Pending Collection",4],["Delayed Samples",2],["Completed Today",18]].map((s)=><Card key={s[0]}><CardContent><p className="text-sm text-slate-500">{s[0]}</p><p className="text-2xl font-bold">{s[1]}</p></CardContent></Card>)}</div><Button>Create New Sample Request</Button><div className="grid gap-3">{samples.map(s=><Card key={s.id}><CardContent className="flex flex-wrap items-center justify-between gap-3"><div><p className="font-semibold">{s.id}</p><p className="text-sm text-slate-600">Medical No: {s.mrn} • {s.type} • {s.test}</p><p className="text-sm text-slate-500">Expected collection: {s.time}</p></div><div className="flex gap-2"><Badge className={s.priority==='Critical'?'bg-red-100 text-red-700':'bg-yellow-100 text-yellow-700'}>{s.priority}</Badge><Badge className={s.status==='Delayed'?'bg-red-100 text-red-700':'bg-blue-100 text-blue-700'}>{s.status}</Badge><Button className="h-8">View Details</Button></div></CardContent></Card>)}</div><Card><CardContent><p className="font-semibold text-red-700">Alert: Delayed or missing information samples</p><p className="text-sm text-slate-600">WTH-2026-1047 is delayed. Confirm transport chain and required metadata.</p></CardContent></Card></main></div>}
