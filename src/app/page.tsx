import Link from "next/link";

const roles = [
  { href: "/contratista", title: "Contratista", body: "Reporta hitos con su evidencia de obra." },
  { href: "/interventoria", title: "Interventoría", body: "Certifica o rechaza cada hito contra el modelo." },
  { href: "/cliente", title: "Cliente", body: "Autoriza el pago de los hitos certificados." },
];

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-10 px-6 py-16">
      <header className="flex flex-col gap-3">
        <h1 className="text-3xl font-semibold tracking-tight">Octoul</h1>
        <p className="text-lg opacity-80">
          Cada pago de obra queda atado a la versión exacta del modelo con la que se construyó y a su evidencia.
        </p>
      </header>
      <ul className="grid gap-4 sm:grid-cols-3">
        {roles.map((role) => (
          <li key={role.href}>
            <Link href={role.href} className="block h-full rounded-xl border border-black/10 p-5 transition hover:border-black/30 dark:border-white/15 dark:hover:border-white/40">
              <h2 className="font-medium">{role.title}</h2>
              <p className="mt-2 text-sm opacity-75">{role.body}</p>
            </Link>
          </li>
        ))}
      </ul>
      <p className="text-sm opacity-70">
        ¿Quieres comprobar un registro sin iniciar sesión? Abre el enlace de verificación de tu proyecto.
      </p>
    </main>
  );
}
