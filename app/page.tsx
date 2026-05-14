import Link from "next/link";
import { FlaskConical, ShieldCheck, Stethoscope, Building2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function LoginPage() {
  return (
    <main className="mx-auto max-w-6xl p-6 md:p-10">
      <section className="rounded-2xl bg-gradient-to-r from-blue-700 to-cyan-600 p-8 text-white">
        <h1 className="text-3xl font-bold">Watheeq | وثيق</h1>
        <p className="mt-2 text-blue-100">A secure digital journey for every medical sample.</p>
        <p className="mt-4 max-w-3xl">Watheeq transforms the medical sample journey from a manual, error-prone process into a documented, fast, and secure digital workflow.</p>
      </section>
      <section className="mt-8 grid gap-4 md:grid-cols-3">
        {[{t:'Doctor',d:'Create requests and track patient samples.',i:Stethoscope},{t:'Laboratory',d:'Prepare and receive samples with readiness workflows.',i:FlaskConical},{t:'Administration',d:'Monitor operations, delays, and quality metrics.',i:Building2}].map((r)=>{
          const I=r.i;return <Card key={r.t}><CardContent><I className="mb-3 text-blue-600"/><h3 className="font-semibold">{r.t}</h3><p className="text-sm text-slate-600">{r.d}</p></CardContent></Card>
        })}
      </section>
      <div className="mt-6 flex items-center gap-4">
        <Link href="/doctor"><Button>Continue as Doctor</Button></Link>
        <p className="flex items-center gap-2 text-sm text-slate-600"><ShieldCheck className="h-4 w-4 text-green-600"/>QR codes never store sensitive patient data directly.</p>
      </div>
    </main>
  );
}
