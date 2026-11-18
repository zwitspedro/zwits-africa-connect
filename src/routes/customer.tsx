import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, LogIn, Package, Search, UserPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { RoleEntry } from "@/components/role-entry";
import { entryMetadata } from "@/lib/entry-metadata";

export const Route = createFileRoute("/customer")({
  head: () => entryMetadata("Customer entry — Zwits", "Create a customer account, log in, browse available services or book a delivery with Zwits in Harare.", "/customer"),
  component: CustomerEntry,
});

function CustomerEntry() {
  return (
    <RoleEntry role="customer">
      <Button asChild size="lg" className="justify-between"><Link to="/signup" preload={false}><span className="flex items-center gap-3"><UserPlus aria-hidden="true" />Create customer account</span><ArrowRight aria-hidden="true" /></Link></Button>
      <Button asChild size="lg" variant="outline" className="justify-between"><Link to="/login" preload={false}><span className="flex items-center gap-3"><LogIn aria-hidden="true" />Customer login</span><ArrowRight aria-hidden="true" /></Link></Button>
      <Button asChild size="lg" variant="outline" className="justify-between"><Link to="/services" preload={false}><span className="flex items-center gap-3"><Search aria-hidden="true" />Browse available services</span><ArrowRight aria-hidden="true" /></Link></Button>
      <Button asChild size="lg" variant="outline" className="justify-between"><Link to="/delivery" preload={false}><span className="flex items-center gap-3"><Package aria-hidden="true" />Book a delivery</span><ArrowRight aria-hidden="true" /></Link></Button>
      <Button asChild size="lg" variant="outline" className="justify-between"><Link to="/book" preload={false}><span className="flex items-center gap-3"><Search aria-hidden="true" />Book a service</span><ArrowRight aria-hidden="true" /></Link></Button>
    </RoleEntry>
  );
}