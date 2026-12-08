import { Suspense } from "react";
import { FileHash } from "@/components/file-hash";

async function ProjectLabel({ params }: { params: Promise<{ projectId: string }> }) {
  const { projectId } = await params;
  return <>proyecto {projectId}</>;
}

export default function VerifyPage({ params }: { params: Promise<{ projectId: string }> }) {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-6 px-6 py-16">
      <header className="flex flex-col gap-2">
        <p className="text-sm opacity-70">
          Verificador público ·{" "}
          <Suspense fallback="proyecto">
            <ProjectLabel params={params} />
          </Suspense>
        </p>
        <h1 className="text-2xl font-semibold">¿Este archivo es el que se firmó?</h1>
      </header>
      <FileHash />
    </main>
  );
}
