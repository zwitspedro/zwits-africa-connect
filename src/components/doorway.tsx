import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ZwitsLogo } from "@/components/zwits-logo";

/** Public doorway deliberately imports no session, listings, maps or portal data. */
export function Doorway() {
  return (
    <div className="dark flex min-h-dvh flex-col bg-background text-foreground">
      <main className="mx-auto flex w-full max-w-lg flex-1 flex-col justify-center px-6 py-10 sm:px-8 sm:py-16">
        <div className="text-center">
          <ZwitsLogo className="justify-center [&>span:last-child]:text-3xl" />
          <p className="mt-4 text-xs font-bold text-primary-text">TRUST. DELIVERED.</p>
          <h1 className="mt-10 text-3xl leading-tight sm:text-4xl">Welcome to Zwits.</h1>
          <p className="mt-4 text-sm text-muted-foreground sm:text-base">How would you like to use Zwits?</p>
        </div>
        <nav aria-label="Choose how to use Zwits" className="mt-9 grid gap-7">
          <div>
            <Button asChild size="lg" className="w-full justify-between gap-4 px-5">
              <Link to="/customer" preload={false}><span>I'M A CUSTOMER</span><ArrowRight aria-hidden="true" /></Link>
            </Button>
            <p className="mt-3 text-center text-sm text-muted-foreground">Book services and deliveries.</p>
          </div>
          <div>
            <Button asChild size="lg" variant="outline" className="w-full justify-between gap-4 border-primary px-5 hover:bg-accent">
              <Link to="/provider" preload={false}><span>I'M A SERVICE PROVIDER</span><ArrowRight aria-hidden="true" /></Link>
            </Button>
            <p className="mt-3 text-center text-sm text-muted-foreground">Offer services, receive jobs and earn.</p>
          </div>
        </nav>
      </main>
      <footer className="px-6 pb-8 text-center text-xs font-bold text-muted-foreground">WE MOVE WITH EACH OTHER.</footer>
    </div>
  );
}