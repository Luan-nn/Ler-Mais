export default function Logo({ compacto = false }) {
  return (
    <div
      className={`flex items-center font-bold leading-none tracking-[-1px] ${
        compacto ? 'text-2xl' : 'text-[30px]'
      }`}
      aria-label="Ler Mais"
    >
      <span className="text-[#1f3c5b]">Ler</span>
      <span className="text-[#2ab66d]">Mais</span>
    </div>
  );
}
