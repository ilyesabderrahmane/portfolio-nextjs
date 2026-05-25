import { personal } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="py-10 border-t border-[#2a3045] text-center text-[#5a6480] text-xs">
      <p>
        © {new Date().getFullYear()}{" "}
        <span className="text-[#4f8ef7]">{personal.name}</span> ·{" "}
        {personal.title} · {personal.location}
      </p>
    </footer>
  );
}
