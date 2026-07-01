import { Button } from "@/components/common/button";

// Contact form with name, email, category, and message fields.
/** Renders the contact page form. */
export function ContactForm() {
  return (
    <form className="glass-surface rounded-[32px] p-6 md:p-8">
      <div className="grid gap-5 md:grid-cols-2">
        <label className="grid gap-2 text-sm text-text-muted">
          Name
          <input type="text" placeholder="Your name" className="rounded-2xl border border-border-mid/70 bg-bg-2/46 px-4 py-3" />
        </label>
        <label className="grid gap-2 text-sm text-text-muted">
          Email
          <input type="email" placeholder="you@example.com" className="rounded-2xl border border-border-mid/70 bg-bg-2/46 px-4 py-3" />
        </label>
        <label className="grid gap-2 text-sm text-text-muted md:col-span-2">
          Category
          <select className="rounded-2xl border border-border-mid/70 bg-bg-2/46 px-4 py-3 text-text-body">
            <option>Research collaboration</option>
            <option>Creative collaboration</option>
            <option>General message</option>
            <option>Speaking or media</option>
          </select>
        </label>
        <label className="grid gap-2 text-sm text-text-muted md:col-span-2">
          Message
          <textarea
            placeholder="Tell me what you are reaching out about."
            className="min-h-[180px] rounded-[24px] border border-border-mid/70 bg-bg-2/46 px-4 py-3"
          />
        </label>
      </div>
      <div className="mt-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <p className="max-w-lg text-sm leading-7 text-text-muted">
          This space is built carefully. Messages are read with the same spirit.
        </p>
        <Button>Send message</Button>
      </div>
    </form>
  );
}
