"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useRegisterMutation } from "../../hooks/useAuth";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

const registerSchema = z
  .object({
    fullName: z.string().min(2, "Nombre requerido"),
    email: z.string().email("Email invalido"),
    password: z.string().min(8, "Minimo 8 caracteres"),
    confirmPassword: z.string().min(8, "Confirmacion requerida"),
  })
  .refine((values) => values.password === values.confirmPassword, {
    message: "Las contrasenas no coinciden",
    path: ["confirmPassword"],
  });

type RegisterValues = z.infer<typeof registerSchema>;

export function RegisterForm() {
  const router = useRouter();
  const registerMutation = useRegisterMutation();
  const form = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      fullName: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = async (values: RegisterValues) => {
    try {
      await registerMutation.mutateAsync({
        fullName: values.fullName,
        email: values.email,
        password: values.password,
      });
      toast.success("Cuenta creada correctamente");
      router.push("/dashboard");
    } catch {
      toast.error("No se pudo completar el registro");
    }
  };

  return (
    <form className="space-y-4" onSubmit={form.handleSubmit(onSubmit)}>
      <h1 className="text-2xl font-semibold">Crear cuenta</h1>
      <div className="space-y-1">
        <label htmlFor="fullName">Nombre completo</label>
        <input
          id="fullName"
          autoComplete="name"
          aria-invalid={Boolean(form.formState.errors.fullName)}
          className="w-full rounded border p-2"
          {...form.register("fullName")}
        />
        <p className="text-sm text-red-600" role="alert">
          {form.formState.errors.fullName?.message}
        </p>
      </div>
      <div className="space-y-1">
        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          autoComplete="email"
          aria-invalid={Boolean(form.formState.errors.email)}
          className="w-full rounded border p-2"
          {...form.register("email")}
        />
        <p className="text-sm text-red-600" role="alert">
          {form.formState.errors.email?.message}
        </p>
      </div>
      <div className="space-y-1">
        <label htmlFor="password">Password</label>
        <input
          id="password"
          type="password"
          autoComplete="new-password"
          aria-invalid={Boolean(form.formState.errors.password)}
          className="w-full rounded border p-2"
          {...form.register("password")}
        />
        <p className="text-sm text-red-600" role="alert">
          {form.formState.errors.password?.message}
        </p>
      </div>
      <div className="space-y-1">
        <label htmlFor="confirmPassword">Confirmar password</label>
        <input
          id="confirmPassword"
          type="password"
          autoComplete="new-password"
          aria-invalid={Boolean(form.formState.errors.confirmPassword)}
          className="w-full rounded border p-2"
          {...form.register("confirmPassword")}
        />
        <p className="text-sm text-red-600" role="alert">
          {form.formState.errors.confirmPassword?.message}
        </p>
      </div>
      <button
        type="submit"
        className="w-full rounded bg-black px-4 py-2 text-white disabled:opacity-50"
        disabled={registerMutation.isPending}
      >
        Registrarme
      </button>
    </form>
  );
}
