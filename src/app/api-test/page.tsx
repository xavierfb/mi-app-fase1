"use client"; // Necesario para usar hooks y eventos en esta página

import { useState } from "react";

export default function ApiTestPage() {
  const [name, setName] = useState("");
  const [value, setValue] = useState("");
  const [response, setResponse] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setResponse(null);

    try {
      const res = await fetch("/api/mongodb", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, value: Number(value) }),
      });

      const data = await res.json();

      if (res.ok) {
        setResponse(`Documento guardado con ID: ${data.id}`);
      } else {
        setResponse(`Error: ${data.message}`);
      }
    } catch (error) {
      setResponse("Error al conectar con la API");
    } finally {
      setLoading(false);
      setName("");
      setValue("");
    }
  }

  return (
    <main style={{ padding: 20, fontFamily: "sans-serif" }}>
      <h1>Test API MongoDB</h1>
      <form onSubmit={handleSubmit}>
        <label>
          Nombre:
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            style={{ marginLeft: 10 }}
          />
        </label>
        <br />
        <label style={{ marginTop: 10, display: "block" }}>
          Valor:
          <input
            type="number"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            required
            style={{ marginLeft: 10 }}
          />
        </label>
        <br />
        <button type="submit" disabled={loading} style={{ marginTop: 10 }}>
          {loading ? "Guardando..." : "Guardar"}
        </button>
      </form>

      {response && (
        <p style={{ marginTop: 20, color: response.startsWith("Error") ? "red" : "green" }}>
          {response}
        </p>
      )}
    </main>
  );
}
