import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AuthCard } from "@/features/auth/components/auth-card";

export default function LoginPage() {
  return (
    <AuthCard
      footerHref="/register"
      footerLabel="Crear cuenta"
      footerText="No tenes cuenta?"
      title="Ingresar a Finova"
    >
      <form className="grid gap-4">
        <Input label="Email" name="email" placeholder="tu@email.com" type="email" />
        <Input label="Password" name="password" placeholder="********" type="password" />
        <Button className="mt-2 w-full" type="submit">
          Ingresar
        </Button>
      </form>
    </AuthCard>
  );
}
