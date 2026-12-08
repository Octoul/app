import { RolePlaceholder } from "@/components/role-placeholder";

export default function ClientPage() {
  return (
    <RolePlaceholder
      title="Cliente"
      items={["Ver los hitos certificados", "Autorizar el pago de un hito", "Consultar la línea de tiempo de firmas"]}
    />
  );
}
