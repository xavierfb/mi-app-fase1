import Link from "next/link";

export default function AboutPage() {
  return (
    <main style={{ fontFamily: "sans-serif", padding: "20px" }}>
      <h1>About</h1>
      <p>Esta es la página About de mi app.</p>
      <Link href="/" style={{ color: "blue", textDecoration: "underline" }}>
        Volver a la página principal
      </Link>
    </main>
  );
}
