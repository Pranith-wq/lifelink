import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "MediSOS — Emergency Hospital & Blood Donor System" },
      { name: "description", content: "MediSOS: instant SOS, nearby hospitals, blood banks and AI-powered donor matching." },
      { property: "og:title", content: "MediSOS — Emergency Hospital & Blood Donor System" },
      { property: "og:description", content: "Instant SOS, nearby hospitals, blood banks and AI donor matching." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <iframe
      src="/medisos.html"
      title="MediSOS"
      style={{
        position: "fixed",
        inset: 0,
        width: "100vw",
        height: "100vh",
        border: "none",
      }}
    />
  );
}
