import Link from "next/link";
export const metadata = { title: "Page not found", robots: { index: false } };
export default function NotFound() {
  return (
    <main className="wrap" style={{ paddingBlock: 120 }}>
      <h1>This page is not here.</h1>
      <p className="lede" style={{ margin: "20px 0 32px" }}>Everything about Mindshift is on one page.</p>
      <div className="btns"><Link href="/" className="btn">Go to Mindshift</Link></div>
    </main>
  );
}
