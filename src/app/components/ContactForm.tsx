import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { Send, User, Mail, Phone, MessageSquare } from "lucide-react";
import { z } from "zod";

const schema = z.object({
  name: z.string().trim().min(2, "Please share your name").max(80),
  email: z.string().trim().email("Valid email required").max(160),
  phone: z.string().trim().min(7, "Phone required").max(24),
  message: z.string().trim().min(10, "Tell us a little more").max(1000),
});

export default function ContactForm({ compact = false }: { compact?: boolean }) {
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const parsed = schema.safeParse(Object.fromEntries(fd.entries()));
    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message ?? "Please check the form");
      return;
    }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 900));
    setLoading(false);
    toast.success("Thanks! A coordinator will reach out within the hour.");
    (e.target as HTMLFormElement).reset();
  }

  return (
    <form onSubmit={onSubmit} className={`grid gap-4 ${compact ? "" : "md:grid-cols-2"}`}>
      <Field icon={<User className="h-4 w-4" />} name="name" placeholder="Full name" />
      <Field icon={<Mail className="h-4 w-4" />} name="email" type="email" placeholder="Email" />
      <Field icon={<Phone className="h-4 w-4" />} name="phone" placeholder="Phone" className={compact ? "" : "md:col-span-2"} />
      <div className={compact ? "" : "md:col-span-2"}>
        <div className="flex items-start gap-3 rounded-xl border border-border bg-white px-4 py-3 focus-within:ring-2 focus-within:ring-primary/30 transition">
          <MessageSquare className="h-4 w-4 mt-1 text-muted-foreground" />
          <textarea
            name="message"
            rows={4}
            required
            maxLength={1000}
            placeholder="Tell us about your move (date, address, sizes…)"
            className="flex-1 bg-transparent outline-none text-sm resize-none"
          />
        </div>
      </div>
      <button
        disabled={loading}
        className={`group inline-flex items-center justify-center gap-2 rounded-xl bg-hero text-white font-semibold py-3.5 px-6 shadow-soft hover:shadow-elevated transition-all disabled:opacity-60 ${
          compact ? "" : "md:col-span-2"
        }`}
      >
        {loading ? "Sending…" : "Request Free Quote"}
        <Send className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
      </button>
    </form>
  );
}

function Field({
  icon,
  name,
  type = "text",
  placeholder,
  className = "",
}: {
  icon: React.ReactNode;
  name: string;
  type?: string;
  placeholder: string;
  className?: string;
}) {
  return (
    <div className={`flex items-center gap-3 rounded-xl border border-border bg-white px-4 py-3 focus-within:ring-2 focus-within:ring-primary/30 transition ${className}`}>
      <span className="text-muted-foreground">{icon}</span>
      <input
        name={name}
        type={type}
        required
        placeholder={placeholder}
        className="flex-1 bg-transparent outline-none text-sm"
      />
    </div>
  );
}
