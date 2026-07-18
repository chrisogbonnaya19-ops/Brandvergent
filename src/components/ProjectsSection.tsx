import { useInViewAnimation } from "@/hooks/useInViewAnimation";

const projects = [
  { name: "evr", desc: "From idea to millions raised for a web3 AI product", img: "https://motionsites.ai/assets/hero-evr-ventures-preview-DZxeVFEX.gif" },
  { name: "Automation Machines", desc: "Streamlining industrial automation processes", img: "https://motionsites.ai/assets/hero-automation-machines-preview-DlTveRIN.gif" },
  { name: "xPortfolio", desc: "Modern portfolio management platform", img: "https://motionsites.ai/assets/hero-xportfolio-preview-D4A8maiC.gif" },
];

function Project({ name, desc, img }: (typeof projects)[number]) {
  const { ref, inView } = useInViewAnimation<HTMLDivElement>();
  return (
    <div ref={ref} className={inView ? "animate-fade-in-up" : "opacity-0"}>
      <div className="ml-20 md:ml-28">
        <h3 className="font-serif-display text-2xl md:text-3xl font-semibold text-[#051A24]">{name}</h3>
        <p className="text-sm md:text-base text-[#051A24]/70 mt-2">{desc}</p>
      </div>
      <img src={img} alt={name} className="w-full mt-6 rounded-2xl shadow-lg object-cover" loading="lazy" />
    </div>
  );
}

export function ProjectsSection() {
  return (
    <section id="projects" className="max-w-[1200px] mx-auto px-6 py-12 flex flex-col gap-16 md:gap-20">
      {projects.map((p) => (
        <Project key={p.name} {...p} />
      ))}
    </section>
  );
}
