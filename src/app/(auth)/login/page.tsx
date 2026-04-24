import Link from "next/link";
import { LoginForm } from "../../../components/auth";

export default function LoginPage() {
  return (
    <main className="space-y-4">
      <LoginForm />
      <p className="text-sm text-gray-600">
        No tenes cuenta?{" "}
        <Link className="underline" href="/register">
          Registrate
        </Link>
      </p>
    </main>
  );
}
