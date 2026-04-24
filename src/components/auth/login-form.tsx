"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useLoginMutation, useVerify2FALoginMutation } from "../../hooks/useAuth";
import { useAuthStore } from "../../store/auth.store";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

const loginSchema = z.object({
  email: z.string().email("Email invalido"),
  password: z.string().min(8, "Minimo 8 caracteres"),
});

const totpSchema = z.object({
  code: z
    .string()
    .min(6, "Codigo invalido")
    .max(6, "Codigo invalido")
    .regex(/^\d+$/, "Solo numeros"),
});

type LoginValues = z.infer<typeof loginSchema>;
type TotpValues = z.infer<typeof totpSchema>;

export function LoginForm() {
  const router = useRouter();
  const pendingTwoFactorToken = useAuthStore((state) => state.pendingTwoFactorToken);
  const pendingTwoFactorUser = useAuthStore((state) => state.pendingTwoFactorUser);
  const loginMutation = useLoginMutation();
  const verify2FAMutation = useVerify2FALoginMutation();

  const loginForm = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  const totpForm = useForm<TotpValues>({
    resolver: zodResolver(totpSchema),
    defaultValues: { code: "" },
  });

  const onSubmitLogin = async (values: LoginValues) => {
    try {
      const result = await loginMutation.mutateAsync(values);
      if (result.requires2FA) {
        toast.info("Ingresa el codigo de tu app autenticadora");
        return;
      }
      toast.success("Sesion iniciada");
      router.push("/dashboard");
    } catch {
      toast.error("No se pudo iniciar sesion");
    }
  };

  const onSubmitTotp = async (values: TotpValues) => {
    if (!pendingTwoFactorToken) {
      toast.error("Sesion 2FA expirada, vuelve a iniciar sesion");
      return;
    }

    try {
      await verify2FAMutation.mutateAsync({
        code: values.code,
        twoFactorToken: pendingTwoFactorToken,
      });
      toast.success("2FA validado correctamente");
      router.push("/dashboard");
    } catch {
      toast.error("Codigo 2FA invalido");
    }
  };

  const isTwoFactorStep = Boolean(pendingTwoFactorToken && pendingTwoFactorUser);

  if (isTwoFactorStep) {
    return (
      <form className="space-y-4" onSubmit={totpForm.handleSubmit(onSubmitTotp)}>
        <h1 className="text-2xl font-semibold">Verificacion 2FA</h1>
        <p className="text-sm text-gray-600">Usuario: {pendingTwoFactorUser?.email}</p>
        <div className="space-y-1">
          <label htmlFor="code">Codigo TOTP</label>
          <input
            id="code"
            inputMode="numeric"
            autoComplete="one-time-code"
            aria-invalid={Boolean(totpForm.formState.errors.code)}
            className="w-full rounded border p-2"
            {...totpForm.register("code")}
          />
          <p className="text-sm text-red-600" role="alert">
            {totpForm.formState.errors.code?.message}
          </p>
        </div>
        <button
          type="submit"
          className="w-full rounded bg-black px-4 py-2 text-white disabled:opacity-50"
          disabled={verify2FAMutation.isPending}
        >
          Verificar
        </button>
      </form>
    );
  }

  return (
    <form className="space-y-4" onSubmit={loginForm.handleSubmit(onSubmitLogin)}>
      <h1 className="text-2xl font-semibold">Iniciar sesion</h1>
      <div className="space-y-1">
        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          autoComplete="email"
          aria-invalid={Boolean(loginForm.formState.errors.email)}
          className="w-full rounded border p-2"
          {...loginForm.register("email")}
        />
        <p className="text-sm text-red-600" role="alert">
          {loginForm.formState.errors.email?.message}
        </p>
      </div>
      <div className="space-y-1">
        <label htmlFor="password">Password</label>
        <input
          id="password"
          type="password"
          autoComplete="current-password"
          aria-invalid={Boolean(loginForm.formState.errors.password)}
          className="w-full rounded border p-2"
          {...loginForm.register("password")}
        />
        <p className="text-sm text-red-600" role="alert">
          {loginForm.formState.errors.password?.message}
        </p>
      </div>
      <button
        type="submit"
        className="w-full rounded bg-black px-4 py-2 text-white disabled:opacity-50"
        disabled={loginMutation.isPending}
      >
        Entrar
      </button>
      <a
        className="block w-full rounded border px-4 py-2 text-center"
        href={`${process.env.NEXT_PUBLIC_API_URL}/auth/google`}
      >
        Continuar con Google
      </a>
    </form>
  );
}
