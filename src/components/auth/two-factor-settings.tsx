"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import {
  useDisable2FAMutation,
  useSetup2FAMutation,
  useVerify2FAMutation,
} from "../../hooks/useAuth";
import { toast } from "sonner";

const verifySchema = z.object({
  code: z.string().min(6).max(6),
});

const disableSchema = z.object({
  code: z.string().min(6).max(6),
});

type VerifyValues = z.infer<typeof verifySchema>;
type DisableValues = z.infer<typeof disableSchema>;

export function TwoFactorSettings() {
  const setup2FA = useSetup2FAMutation();
  const verify2FA = useVerify2FAMutation();
  const disable2FA = useDisable2FAMutation();

  const verifyForm = useForm<VerifyValues>({
    resolver: zodResolver(verifySchema),
    defaultValues: { code: "" },
  });
  const disableForm = useForm<DisableValues>({
    resolver: zodResolver(disableSchema),
    defaultValues: { code: "" },
  });

  const onSetup = async () => {
    try {
      await setup2FA.mutateAsync();
      toast.success("Setup 2FA generado");
    } catch {
      toast.error("No se pudo iniciar setup 2FA");
    }
  };

  const onVerify = async (values: VerifyValues) => {
    try {
      await verify2FA.mutateAsync({ code: values.code });
      toast.success("2FA activado");
    } catch {
      toast.error("No se pudo verificar el codigo");
    }
  };

  const onDisable = async (values: DisableValues) => {
    try {
      await disable2FA.mutateAsync({ code: values.code });
      toast.success("2FA desactivado");
    } catch {
      toast.error("No se pudo desactivar 2FA");
    }
  };

  return (
    <section className="space-y-4 rounded border p-4">
      <h2 className="text-lg font-semibold">Seguridad 2FA</h2>
      <button type="button" className="rounded bg-black px-4 py-2 text-white" onClick={onSetup}>
        Generar setup 2FA
      </button>

      {setup2FA.data ? (
        <div className="space-y-1 rounded bg-gray-50 p-3 text-sm">
          <p>
            <strong>Secret:</strong> {setup2FA.data.secret}
          </p>
          <p>
            <strong>otpauth:</strong> {setup2FA.data.otpauthUrl}
          </p>
          <p>Usa este secret en tu app autenticadora y luego verifica el codigo.</p>
        </div>
      ) : null}

      <form className="space-y-2" onSubmit={verifyForm.handleSubmit(onVerify)}>
        <label htmlFor="verifyCode">Codigo para activar 2FA</label>
        <input id="verifyCode" className="w-full rounded border p-2" {...verifyForm.register("code")} />
        <button type="submit" className="rounded border px-4 py-2">
          Verificar y activar
        </button>
      </form>

      <form className="space-y-2" onSubmit={disableForm.handleSubmit(onDisable)}>
        <label htmlFor="disableCode">Codigo para desactivar 2FA</label>
        <input id="disableCode" className="w-full rounded border p-2" {...disableForm.register("code")} />
        <button type="submit" className="rounded border px-4 py-2">
          Desactivar 2FA
        </button>
      </form>
    </section>
  );
}
