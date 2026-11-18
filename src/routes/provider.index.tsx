import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, LogIn, Truck, UserPlus, LayoutDashboard } from "lucide-react";
import { Button } from "@/components/ui/button";
import { RoleEntry } from "@/components/role-entry";
import { entryMetadata } from "@/lib/entry-metadata";

export const Route = createFileRoute("/provider/")({
  head: () => entryMetadata("Service provider entry — Zwits", "Register or log in as a Zwits service provider, access deliveries or open the provider hub in Harare.", "/provider"),
  component: ProviderEntry,
});

function ProviderEntry() {
  return (
    <RoleEntry role="provider">
      <Button asChild size="lg" className="justify-between"><Link to="/provider-signup" preload={false}><span className="flex items-center gap-3"><UserPlus aria-hidden="true" />Register as a service provider</span><ArrowRight aria-hidden="true" /></Link></Button>
      <Button asChild size="lg" variant="outline" className="justify-between"><Link to="/provider-login" preload={false}><span className="flex items-center gap-3"><LogIn aria-hidden="true" />Existing provider login</span><ArrowRight aria-hidden="true" /></Link></Button>
      <Button asChild size="lg" variant="outline" className="justify-between"><Link to="/driver" preload={false}><span className="flex items-center gap-3"><Truck aria-hidden="true" />Delivery provider access</span><ArrowRight aria-hidden="true" /></Link></Button>
      <Button asChild size="lg" variant="outline" className="justify-between"><Link to="/provider/dashboard" preload={false}><span className="flex items-center gap-3"><LayoutDashboard aria-hidden="true" />Provider hub</span><ArrowRight aria-hidden="true" /></Link></Button>
    </RoleEntry>
  );
}
