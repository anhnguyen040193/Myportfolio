const ProjectComponent = () => {
  const projects = [
    {
      id: "project-1",
      title: "Quantum Dashboard",
      description:
        "Enterprise-grade admin panel with real-time data visualization and predictive analytics engine.",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuCxwE1SGhJUbySISlB6UiJglTvH2JLdF6-nJNhPFCiyxtvcUlPFD0nF8PIoPolgPHVxDD0VZ2f615GsMjr6LLGCfSGppAgNPMZmfpr03209Fs9Yvlz3poJ0MqTbXLnl0XPeHZ6y567ifahpoxaPAFGNjzYugbZGVwfMvk6pfgLB--gfSzmYlp7LmodbbhN6lQ0cAk1UvhcejS1CCNKeOKzB4vcYx68cdzbf-rL_xC4FzDGegoQNZHxcBGq_0M7fpKkhhZHxRVASybM",
      tags: ["React", "D3.js", "Tailwind"],
      link: "https://quantum-dashboard.com",
    },
    {
      id: "project-2",
      title: "Eco-living Tracker",
      description:
        "Sustainable lifestyle companion helping urban users reduce their daily carbon footprint.",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuCU7lxCmGKd8KXHLUpGIGTR0OMU2NobOUelP_rlOICNCld7siP4l2FIy9dezBhBXoJKZZzh22KTyiL6tZuO1rE9UMYbcqZv01M5yvirwngWxMAlH28ym1PbzXUO0D4hN8Daev1SJ7LTvJM1rlVaMUe17lzwlvWMSlzKfMmn7AnCLK7xP7OLka2s3oX8-9JZ7PYYZIs4UbWQs1_E2F-zgmbzDn9QLJzadW5u8Vmdy70G_me2OqCcHCErBKNr0BYWDReSd7Olm9ijHo4",
      tags: ["Flutter", "Dart", "Node.js"],
      link: "https://eco-living-tracker.com",
    },
    {
      id: "project-3",
      title: "Nexus AI Chat",
      description:
        "Next-generation conversational interface featuring advanced context awareness.",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuAUSDYNzJXLbV5rLmjWHjLJVQTbzw2xQchd2-oOooATYRh2B9QOTdggPJqQq2bwNi4JQ7JCSr4gUFuDT8bfZXcMk4r_MhYP2VwZ7ckMF-mIDlmjfSu8vBynyFshs77fL2IHRXXUaWjMDbmUxvSIB1N6O2AOrDOHAEgANl3XTOlX-1UQGT0NknFoMkA7S1-NdsWsdJUHKdZtQnH3LZmdaX924fZcnux1tVsUw61fYMUT8NQ2YEfNRXb1Dv4EhvDO2-p7WRvNYfllBz0",
      tags: ["Next.js", "OpenAI", "Supabase"],
      link: "https://nexus-ai-chat.com",
    },
    {
      id: "project-4",
      title: "Horizon VR Real Estate",
      description:
        "Immersive virtual reality property touring experience for luxury real estate developers.",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuB-GKUJZWYNUCgbPGZewUuVEcyBzR3i53qbHJqpa9j34hc2Izbvhcvf-qq_qH9mpVa39oXrH-L4wzJxXI1dkQShgNNETRAJuQk5g5r-_8OoE0wKnz_HrHUHl7sMF0EQr8zlpKpqcBz2HioJd0ROc9UnMmGIrQTMB3r4yKmouC6RkPmfZH9X0cyQMQYQuDVn_xSJ_uwC9HJX-wG1ijs66SL3OIni4g4ZV4hETuvN6LzqU7ZQAUEZwHj2cz9dEAsCEmqzTEa4wnPQpG8",
      tags: ["Unity", "C#", "Three.js"],
      link: "https://horizon-vr-real-estate.com",
    },
    {
      id: "project-5",
      title: "Vivid Branding System",
      description:
        "Complete visual identity system for a creative studio including motion guidelines.",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuCJXf8VRBOhCW3tK2R7fz_U5PnULBqBFePQCRQOhZmYvpnB_bOL5nsV1Cys9wRMp6WJA2NR3RxMEXPN-IeM17AzEk0tlwGZtqNk7xh98-mOPHkYwn82g5RFZyyBfZe-G2jjv3FdRoQhww1vfYpxjjvth2qVigi2XGkoPdnN4SY1j_rSQNw61bG-f1QWg-AWYBK_6E6EhKPaKj3As_x5ASfJCaxIVd1onIsKqiKpho3kVVnbQLtgGj5EIBSVOkHRxUvMZuOF5h4zn8I",
      tags: ["Figma", "Adobe Suite", "Motion"],
      link: "https://vivid-branding-system.com",
    },
    {
      id: "project-6",
      title: "DevFlow CLI Tool",
      description:
        "A high-performance command-line tool designed to automate cloud deployment workflows.",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuD1xsi2rsfsGJA8LIxSGv_waF-P6ZhitD4JXke8SM64vSQiSkix0vt-rZeaPEuv5ImvgO45xXcryWdD11Jc2wSJGYc39E6a6T0_zo7RO2McZ4CuzugzIRHM7Nehviis0w0pegwwX8gXj_rtGYeQixQcAtVoUaK5ol0qleWHnUgxz7i19nRuPyPdA9s1ItTjZC9Vt1NwIYyKlGY5uzSik0N7v9AS1F8OcoEKb-AjGxZeNBDxRiiUYHEigh1i7TsqyR8mjlxw1hUBlME",
      tags: ["Rust", "AWS", "Docker"],
      link: "https://devflow-cli-tool.com",
    },
  ];
  return (
    <main className="flex-1 max-w-7xl mx-auto w-full px-4 py-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project) => (
          <div
            key={project.id}
            className="project-card group bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden transition-all duration-300 flex flex-col cursor-pointer"
          >
            <div className="relative aspect-video overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity z-10 flex items-end p-4">
                <button className="w-full py-2 bg-primary text-white rounded-lg font-medium shadow-lg shadow-primary/40">
                  View Details
                </button>
              </div>
              <div
                className="w-full h-full bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                data-alt={project.title}
                style={{
                  backgroundImage: `url('${project.image}')`,
                }}
              ></div>
            </div>
            <div className="p-5 flex-1 flex flex-col gap-3">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-bold group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <span className="material-symbols-outlined text-slate-400 text-sm">
                  open_in_new
                </span>
              </div>
              <p className="text-slate-600 dark:text-slate-400 text-sm line-clamp-2 text-left">
                {project.description}
              </p>
              <div className="mt-auto flex flex-wrap gap-2">
                {project.tags.map((tag,idx) => (
                  <span
                    key={`${tag}-${idx}`}
                    className="px-2 py-1 text-[10px] font-bold uppercase tracking-wider bg-primary/10 text-primary rounded border border-primary/20"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-16 flex flex-col items-center gap-4 text-center">
        <button className="flex items-center gap-2 px-8 py-3 bg-slate-200 dark:bg-slate-800 hover:bg-primary/20 text-slate-900 dark:text-slate-100 rounded-lg font-semibold transition-all group cursor-pointer">
          Load More Projects
          <span className="material-symbols-outlined group-hover:translate-y-1 transition-transform">
            expand_more
          </span>
        </button>
      </div>
    </main>
  );
};

export default ProjectComponent;
