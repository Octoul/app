import { RolePlaceholder } from "@/components/role-placeholder";

export default function ContractorPage() {
  return (
    <RolePlaceholder
      title="Contratista"
      items={["Subir una nueva versión del conjunto documental", "Reportar un hito con fotos y acta de avance", "Reenviar un hito rechazado"]}
    />
  );
}
