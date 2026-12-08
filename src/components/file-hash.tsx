"use client";

import { useState } from "react";
import { sha256Hex } from "@/lib/hash";

// Drop a file, get its SHA-256. Comparing against the on-chain record comes with the API.
export function FileHash() {
  const [hash, setHash] = useState<string | null>(null);
  const [name, setName] = useState<string | null>(null);

  async function onFile(file: File | undefined) {
    if (!file) return;
    setName(file.name);
    setHash(await sha256Hex(file));
  }

  return (
    <div className="flex flex-col gap-4">
      <label className="flex cursor-pointer flex-col items-center gap-2 rounded-xl border border-dashed border-black/20 p-10 text-center dark:border-white/25">
        <span className="font-medium">Suelta aquí el modelo IFC o el acta</span>
        <span className="text-sm opacity-70">El archivo no sale de tu equipo: solo se calcula su huella.</span>
        <input type="file" className="sr-only" onChange={(e) => onFile(e.target.files?.[0])} />
      </label>
      {hash && (
        <p className="break-all font-mono text-sm">
          <span className="opacity-70">{name}</span>
          <br />
          SHA-256: {hash}
        </p>
      )}
    </div>
  );
}
