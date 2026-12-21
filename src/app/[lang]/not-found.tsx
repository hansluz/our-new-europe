import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-x py-32 text-center">
      <p className="font-serif text-8xl font-semibold text-citizen">404</p>
      <h1 className="mt-4 text-3xl font-semibold">Seite nicht gefunden · Page not found</h1>
      <Link href="/" className="btn btn-primary mt-8">
        ← Start
      </Link>
    </section>
  );
}
