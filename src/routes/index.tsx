import { createFileRoute } from "@tanstack/react-router";
import { Doorway } from "@/components/doorway";
import { entryMetadata } from "@/lib/entry-metadata";

export const Route = createFileRoute("/")({
  head: () => entryMetadata("Zwits — Trust. Delivered. | Choose your experience", "Welcome to Zwits. Choose customer or service provider for services and deliveries in Harare.", "/"),
  component: Doorway,
});
