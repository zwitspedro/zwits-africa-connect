import { useEffect } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { ZwitsLogo } from "@/components/zwits-logo";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/use-auth";
import { resolveLanding } from "@/lib/auth-nav";

/** Session/role reads begin only after a visitor leaves the public doorway. */
export function RoleEntry({ role, children }: { role: "customer" | "provider"; children: React.ReactNode }) {
  const { user, loading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) return;
    let active = true;
    void resolveLanding(user.id).then((to) => {
      if (active) void navigate({ to, replace: true });
    }).catch(() => { /* Existing protected destinations remain available for retry. */ });
    return () => { active = false; };
  }, [user?.id, navigate]);

  return (
    <div data-experience={role} className="flex min-h-dvh flex-col bg-background text-foreground">
      <header className="mx-auto flex w-full max-w-lg items-center justify-between gap-4 px-6 py-6 sm:px-8">
        <ZwitsLogo />
        <Button asChild variant="ghost" size="icon"><Link to="/home" preload={false} aria-label="Back to role choices"><ArrowLeft aria-hidden="true" /></Link></Button>
      </header>
      <main className="mx-auto flex w-full max-w-lg flex-1 flex-col justify-center px-6 pb-12 pt-6 sm:px-8">
        <p className="text-xs font-bold text-primary-text">TRUST. DELIVERED.</p>
        <h1 className="mt-4 text-3xl leading-tight">{role === "customer" ? "Zwits for customers." : "Zwits for providers."}</h1>
        <p className="mt-4 text-sm text-muted-foreground">{role === "customer" ? "Book services and deliveries." : "Offer services, receive jobs and earn."}</p>
        {loading || user ? <p role="status" className="mt-8 text-sm text-muted-foreground">Opening your Zwits experience…</p> : <nav aria-label={`${role} options`} className="mt-8 grid gap-3">{children}</nav>}
      </main>
      <footer className="px-6 pb-8 text-center text-xs font-bold text-muted-foreground">WE MOVE WITH EACH OTHER.</footer>
    </div>
  );
}