import { Store, BedDouble, ArrowRight } from "lucide-react";
import StaggerGrid from "../../components/StaggerGrid";

const projects = [
  {
    id: 1,
    icon: Store,
    title: "Joetech Shops",
    description:
      "A multi-tenant storefront platform where small businesses create an account, list products and take orders.",
    link: "/shops",
    external: false,
    linkLabel: "Visit Joetech Shops",
    ariaLabel: "Visit Joetech Shops",
  },
  {
    id: 2,
    icon: BedDouble,
    title: "RoomFinder",
    description:
      "A Lagos hotel booking platform with a hotel directory, owner claims, bookings and event-hall enquiries.",
    link: "https://roomfinder-zeta.vercel.app",
    external: true,
    linkLabel: "Visit RoomFinder",
    ariaLabel: "Visit RoomFinder",
  },
];

const OngoingProjects = () => {
  return (
    <section
      className="relative py-20 md:py-28 px-4 sm:px-6 lg:px-8 bg-[#0A0A0A] overflow-hidden"
      aria-labelledby="ongoing-projects-heading"
    >
      <div
        aria-hidden="true"
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[400px] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center top, rgba(59,130,246,0.07) 0%, transparent 70%)",
        }}
      />
      <div className="relative max-w-7xl mx-auto">
        <div className="text-center mb-14 md:mb-20">
          <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.25em] text-blue-400">
            What we are building
          </p>
          <h2
            id="ongoing-projects-heading"
            className="font-display text-3xl md:text-5xl font-bold text-white mb-5"
          >
            Ongoing Projects
          </h2>
          <p className="text-lg md:text-xl text-slate-400 max-w-3xl mx-auto leading-relaxed">
            Products we are building right now at Joetech — follow along as they grow.
          </p>
        </div>
        <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto" staggerDelay={150}>
          {projects.map((project) => {
            const IconComponent = project.icon;
            return (
              <article key={project.id} className="card-glow rounded-2xl p-8 flex flex-col group">
                <div className="mb-6 flex items-start justify-between">
                  <div className="w-14 h-14 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
                    <IconComponent className="w-7 h-7 text-blue-400 transition-transform duration-500 group-hover:scale-110" aria-hidden="true" />
                  </div>
                  <span className="inline-flex items-center gap-1.5 bg-amber-400/10 text-amber-300 border border-amber-400/20 text-xs font-semibold px-3 py-1.5 rounded-full">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-300 animate-pulse" />
                    Ongoing
                  </span>
                </div>
                <h3 className="font-display text-xl font-semibold text-white mb-3">{project.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-8 flex-grow">{project.description}</p>
                <a
                  href={project.link}
                  {...(project.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-blue-400 hover:text-blue-300 transition-colors duration-300 focus:outline-none"
                  aria-label={project.ariaLabel}
                >
                  {project.linkLabel}
                  <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1.5 transition-transform duration-300" aria-hidden="true" />
                </a>
              </article>
            );
          })}
        </StaggerGrid>
      </div>
    </section>
  );
};

export default OngoingProjects;
