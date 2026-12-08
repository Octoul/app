import Link from "next/link";

// Temporary shell for the role views until passkey sign-in lands (Deliverable 2).
export function RolePlaceholder({ title, items }: { title: string; items: string[] }) {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-6 px-6 py-16">
      <Link href="/" className="text-sm opacity-70 hover:opacity-100">← Octoul</Link>
      <h1 className="text-2xl font-semibold">{title}</h1>
      <ul className="list-disc space-y-2 pl-5 opacity-80">
        {items.map((item) => <li key={item}>{item}</li>)}
      </ul>
    </main>
  );
}
