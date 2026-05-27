import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AuthCard } from "@/features/auth/components/auth-card";

export default function RegisterPage() {
  return (
    <AuthCard
      footerHref="/login"
      footerLabel="Ingresar"
      footerText="Ya tenes cuenta?"
      title="Crear cuenta"
    >
      <form className="grid gap-4">
        <Input label="Nombre" name="fullName" placeholder="Tu nombre" />
        <Input label="Email" name="email" placeholder="tu@email.com" type="email" />
        <Input label="Password" name="password" placeholder="********" type="password" />
        <Button className="mt-2 w-full" type="submit">
          Registrarme
        </Button>
      </form>
    </AuthCard>
  );
}
