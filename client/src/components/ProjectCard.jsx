
  import { Sparkles, ArrowUpRight } from "lucide-react";

  function ProjectCard({ project }) {
    return (
      <article className="group relative overflow-hidden rounded-3xl border border-[#E9DFFF] bg-white transition-all duration-500 hover:-translate-y-2 hover:border-[#CDB8F5] hover:shadow-[0_25px_60px_rgba(108,59,206,0.13)]">

        {/* Project Image */}
        <div className="relative aspect-[16/10] overflow-hidden bg-[#F5F0FF]">
          <img
            src={project.image}
            alt={project.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-[#30234A]/50 via-transparent to-transparent opacity-70" />

          {/* Category Badge */}
          <span className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/90 px-4 py-2 text-[11px] font-bold uppercase tracking-wider text-[#7545C5] shadow-sm backdrop-blur-md">
            <Sparkles size={13} />
            {project.label}
          </span>

          {/* Decorative Icon */}
          <div className="absolute bottom-5 right-5 flex h-11 w-11 items-center justify-center rounded-full border border-white/50 bg-white/90 text-[#7545C5] shadow-lg transition-all duration-300 group-hover:rotate-45 group-hover:bg-[#7545C5] group-hover:text-white">
            <ArrowUpRight size={21} />
          </div>
        </div>

        {/* Project Content */}
        <div className="relative p-6 md:p-7">

          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#9870D9]">
            {project.category}
          </p>

          <h3 className="mt-3 text-xl font-bold tracking-tight text-[#30234A] transition-colors duration-300 group-hover:text-[#7545C5] md:text-2xl">
            {project.name}
          </h3>

          <p className="mt-3 text-sm leading-7 text-[#786D89]">
            {project.description}
          </p>

          {/* Bottom Accent */}
          <div className="mt-6 flex items-center gap-2">
            <span className="h-1 w-10 rounded-full bg-[#9870D9] transition-all duration-500 group-hover:w-16" />
            <span className="h-1 w-3 rounded-full bg-[#DCCBFA]" />
            <span className="h-1 w-2 rounded-full bg-[#EDE5FA]" />
          </div>

        </div>
      </article>
    );
  }

  export default ProjectCard;
