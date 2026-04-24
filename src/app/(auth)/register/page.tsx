import Link from "next/link";
import { RegisterForm } from "../../../components/auth";

export default function RegisterPage() {
  return (
    <main className="space-y-4">
      <RegisterForm />
      <p className="text-sm text-gray-600">
        Ya tenes cuenta?{" "}
        <Link className="underline" href="/login">
          Iniciar sesion
        </Link>
      </p>
    </main>
  );
}
