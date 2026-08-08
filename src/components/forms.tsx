import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { AlertCircle, CheckCircle2, Loader2, Send, WandSparkles } from "lucide-react";
import { Button, Card, Input, Select, Textarea } from "./ui";
import { useContent } from "../context/ContentContext";
import { useAuth } from "../context/AuthContext";
import { formatCurrency } from "../lib/utils";
import type { LeadInput } from "../types/content";

const serviceOptions = [
  { label: "Website Development", value: "Website Development" },
  { label: "Custom Web Applications", value: "Custom Web Applications" },
  { label: "Maintenance & Support", value: "Maintenance & Support" },
  { label: "Consultation", value: "Consultation" }
];

const budgetOptions = [
  { label: "₹25k - ₹50k", value: "₹25k - ₹50k" },
  { label: "₹50k - ₹1L", value: "₹50k - ₹1L" },
  { label: "₹1L+", value: "₹1L+" },
  { label: "Need a quote", value: "Need a quote" }
];

export function LeadForm({ source = "website" }: { source?: string }) {
  const { saveLead } = useContent();
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm<LeadInput>({
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      company: "",
      service: "Website Development",
      budget: "Need a quote",
      message: "",
      source
    }
  });

  async function onSubmit(data: LeadInput) {
    setStatus("idle");
    setMessage("");
    setBusy(true);

    try {
      await saveLead({ ...data, source });
      reset();
      setStatus("success");
      setMessage("Your enquiry was sent successfully. I’ll follow up shortly.");
    } catch (error) {
      console.error("Failed to save lead", error);
      setStatus("error");
      setMessage("Your enquiry could not be sent right now. Please try again or contact me directly by email.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <Card>
      <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
        {status === "success" ? (
          <div className="flex items-start gap-3 rounded-2xl border border-emerald-400/30 bg-emerald-500/10 p-4 text-sm text-emerald-200">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
            <p>{message}</p>
          </div>
        ) : null}
        {status === "error" ? (
          <div className="flex items-start gap-3 rounded-2xl border border-red-400/30 bg-red-500/10 p-4 text-sm text-red-200">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <p>{message}</p>
          </div>
        ) : null}
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-2 block text-xs font-medium uppercase tracking-[0.2em] text-text-secondary">
              Name
            </label>
            <Input
              {...register("name", { required: "Your name is required", minLength: { value: 2, message: "Please enter at least 2 characters" } })}
              placeholder="Your name"
            />
            {errors.name ? <p className="mt-2 text-xs text-red-300">{errors.name.message}</p> : null}
          </div>
          <div>
            <label className="mb-2 block text-xs font-medium uppercase tracking-[0.2em] text-text-secondary">
              Email
            </label>
            <Input
              {...register("email", {
                required: "Email is required",
                pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Please enter a valid email address" }
              })}
              placeholder="you@company.com"
            />
            {errors.email ? <p className="mt-2 text-xs text-red-300">{errors.email.message}</p> : null}
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-2 block text-xs font-medium uppercase tracking-[0.2em] text-text-secondary">
              Phone
            </label>
            <Input {...register("phone", { minLength: { value: 7, message: "Please enter a valid phone number" } })} placeholder="+91..." />
          </div>
          <div>
            <label className="mb-2 block text-xs font-medium uppercase tracking-[0.2em] text-text-secondary">
              Company
            </label>
            <Input {...register("company")} placeholder="Company name" />
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-2 block text-xs font-medium uppercase tracking-[0.2em] text-text-secondary">
              Service
            </label>
            <Select {...register("service")} options={serviceOptions} />
          </div>
          <div>
            <label className="mb-2 block text-xs font-medium uppercase tracking-[0.2em] text-text-secondary">
              Budget
            </label>
            <Select {...register("budget")} options={budgetOptions} />
          </div>
        </div>
        <div>
          <label className="mb-2 block text-xs font-medium uppercase tracking-[0.2em] text-text-secondary">
            Project brief
          </label>
          <Textarea
            {...register("message", {
              required: "Tell me what you need",
              minLength: { value: 20, message: "Please share a bit more detail so I can help properly" }
            })}
            rows={5}
            placeholder="What are you building and what outcome do you want?"
          />
          {errors.message ? <p className="mt-2 text-xs text-red-300">{errors.message.message}</p> : null}
        </div>
        <Button type="submit" className="w-full" disabled={busy}>
          {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
          {busy ? "Sending..." : "Send enquiry"}
        </Button>
      </form>
    </Card>
  );
}

export function QuoteCalculator() {
  const [pages, setPages] = useState(5);
  const [cms, setCms] = useState(true);
  const [seo, setSeo] = useState(true);
  const [support, setSupport] = useState(false);

  const estimate = useMemo(() => {
    let total = 24000 + Math.max(0, pages - 5) * 3500;
    if (cms) total += 12000;
    if (seo) total += 8000;
    if (support) total += 6000;
    return total;
  }, [pages, cms, seo, support]);

  return (
    <Card>
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <WandSparkles className="h-5 w-5 text-brand-400" />
          <h3 className="font-display text-xl font-semibold text-white">Quote calculator</h3>
        </div>
        <div className="space-y-5 text-sm text-text-secondary">
          <label className="block">
            Pages: {pages}
            <input
              type="range"
              min={3}
              max={12}
              value={pages}
              onChange={(event) => setPages(Number(event.target.value))}
              className="mt-3 w-full accent-brand-500"
            />
          </label>
          <label className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
            <span>Admin dashboard</span>
            <input type="checkbox" checked={cms} onChange={(event) => setCms(event.target.checked)} />
          </label>
          <label className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
            <span>SEO package</span>
            <input type="checkbox" checked={seo} onChange={(event) => setSeo(event.target.checked)} />
          </label>
          <label className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
            <span>Maintenance support</span>
            <input type="checkbox" checked={support} onChange={(event) => setSupport(event.target.checked)} />
          </label>
        </div>
        <div className="rounded-2xl border border-brand-400/30 bg-brand-500/10 p-5">
          <p className="text-xs uppercase tracking-[0.22em] text-brand-400">Estimated investment</p>
          <p className="mt-2 font-display text-3xl font-semibold text-white">{formatCurrency(estimate)}</p>
        </div>
      </div>
    </Card>
  );
}

export function AdminGate() {
  const { mode } = useAuth();
  if (mode !== "preview") return null;
  return null;
}
