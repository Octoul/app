import { RolePlaceholder } from "@/components/role-placeholder";

export default function SupervisorPage() {
  return (
    <RolePlaceholder
      title="Interventoría"
      items={["Revisar los hitos reportados", "Certificar un hito contra la versión publicada del modelo", "Rechazar un hito con su motivo"]}
    />
  );
}
