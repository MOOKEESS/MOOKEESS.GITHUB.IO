import { AlertTriangle } from "lucide-react";
import { AppNav } from "@/components/nav";
import { Card, CardContent } from "@/components/ui/card";

const alerts=[['Delayed Sample','Liver biopsy sample for patient #1045 has not reached the lab within 30 minutes of collection.','red'],['Missing Test Type','Sample request WTH-2026-1047 missing required test type.','yellow'],['Critical Priority Sample','WTH-2026-1045 marked critical and requires immediate processing.','red'],['Sample Not Received Within 30 Minutes','WTH-2026-1046 transport check required.','yellow']]
export default function Alerts(){return <div className="p-6 lg:flex gap-6"><AppNav/><main className="flex-1 space-y-4"><h1 className="text-2xl font-bold">Alerts Center</h1>{alerts.map(([t,d,c])=><Card key={t}><CardContent className="flex items-start gap-3"><AlertTriangle className={c==='red'?'text-red-600':'text-yellow-600'}/><div><p className="font-semibold">{t}</p><p className="text-sm text-slate-600">{d}</p></div></CardContent></Card>)}</main></div>}
