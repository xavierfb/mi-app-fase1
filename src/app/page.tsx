import Link from "next/link";

export default function HomePage() {
  return (
    <main style={{ fontFamily: "sans-serif", padding: "20px" }}>
      <h1>Página principal</h1>
      <p>Bienvenido a mi primera app con Next.js</p>
      <Link href="/about" style={{ color: "blue", textDecoration: "underline" }}>
        Ir a About
      </Link>
    </main>
  );
}

