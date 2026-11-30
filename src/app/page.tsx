import Portfolio from "@/components/portfolio";

export default function HomePage() {
  return <Portfolio initialYear={new Date().getFullYear()} />;
}
