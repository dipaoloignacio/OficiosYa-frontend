"use client";

export default function RootError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="mx-auto max-w-3xl space-y-4 px-4 py-10">
      <h1 className="text-2xl font-semibold">Algo salio mal</h1>
      <p className="text-sm text-gray-600">
        Ocurrio un error inesperado. Puedes intentar nuevamente.
      </p>
      <p className="rounded border bg-white p-3 text-xs text-gray-500">{error.message}</p>
      <button type="button" className="rounded bg-black px-4 py-2 text-white" onClick={reset}>
        Reintentar
      </button>
    </main>
  );
}
