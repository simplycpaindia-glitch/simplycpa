import { Mail } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { CONTACT_EMAIL } from "@/lib/site";

/** The last thing on the home page: how to reach us to work together. */
export function CollabStrip() {
  return (
    <section className="border-t border-ink-950/10 py-12">
      <Container>
        <div className="surface-card flex flex-col items-start justify-between gap-4 rounded-2xl bg-paper-100 p-6 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-display text-xl font-medium text-ink-950">Want to collaborate with SimplyCPA?</h2>
            <p className="mt-1 text-sm text-ink-400">
              Educators, CPAs, firms and student groups: write to us about content, partnerships or corrections.
            </p>
          </div>
          <a
            href={`mailto:${CONTACT_EMAIL}?subject=Collaboration%20with%20SimplyCPA`}
            className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-brand px-4 py-2.5 text-sm font-medium text-on-brand hover:bg-brand-hover"
          >
            <Mail className="size-4" aria-hidden />
            {CONTACT_EMAIL}
          </a>
        </div>
      </Container>
    </section>
  );
}
