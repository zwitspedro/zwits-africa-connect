import { createFileRoute } from "@tanstack/react-router";
import { Doorway } from "@/components/doorway";
import { entryMetadata } from "@/lib/entry-metadata";

export const Route = createFileRoute("/home")({
  head: () => entryMetadata("Welcome to Zwits — Customer or Service Provider", "How would you like to use Zwits? Book services and deliveries, or offer services and receive jobs in Harare.", "/"),
  component: Doorway,
});
