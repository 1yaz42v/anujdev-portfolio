import { RevealOnScroll } from "../RevealOnScroll";

export const Projects = () => {
  return (
    <section
      id="projects"
      className="min-h-screen flex items-center justify-center py-20"
    >
      <RevealOnScroll>
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent text-center">
            Featured Projects
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Project 1 */}
            <div className="p-6 rounded-xl border border-white/10 hover:-translate-y-1 hover:border-blue-500/30 hover:shadow-[0px_2px_rgba(59,130,246,0.1)] transition-all">
              <h3 className="text-xl font-bold mb-2">Cloud Platform</h3>
              <p className="text-gray-400 mb-4">
                Scalable cloud infrastructure management with real-time
                monitoring and automated scaling
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                {["React", "Node.js", "AWS", "Docker"].map((tech) => (
                  <span
                    key={tech}
                    className="bg-blue-500/10 text-blue-400 py-1 px-3 rounded-full text-sm mr-2 hover:bg-blue-500/20 hover:shadow-[0_2px_8px_rgba(59,130,246,0.3)] transition"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <div className="flex justify-between items-center">
                <a
                  href="#"
                  className="text-blue-400 hover:text-blue-300 transition-colors my-4"
                >
                  View Project 🡆
                </a>
              </div>
            </div>

            {/* Project 2 */}
            <div className="p-6 rounded-xl border border-white/10 hover:-translate-y-1 hover:border-blue-500/30 hover:shadow-[0px_2px_rgba(59,130,246,0.1)] transition-all">
              <h3 className="text-xl font-bold mb-2">E-Commerce Dashboard</h3>
              <p className="text-gray-400 mb-4">
                Full-featured dashboard for managing products, orders, and
                customers with analytics.
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                {["Next.js", "MongoDB", "Tailwind", "Stripe"].map((tech) => (
                  <span
                    key={tech}
                    className="bg-blue-500/10 text-blue-400 py-1 px-3 rounded-full text-sm mr-2 hover:bg-blue-500/20 hover:shadow-[0_2px_8px_rgba(59,130,246,0.3)] transition"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <div className="flex justify-between items-center">
                <a
                  href="#"
                  className="text-blue-400 hover:text-blue-300 transition-colors my-4"
                >
                  View Project 🡆
                </a>
              </div>
            </div>

            {/* Project 3 */}
            <div className="p-6 rounded-xl border border-white/10 hover:-translate-y-1 hover:border-blue-500/30 hover:shadow-[0px_2px_rgba(59,130,246,0.1)] transition-all">
              <h3 className="text-xl font-bold mb-2">AI Chatbot</h3>
              <p className="text-gray-400 mb-4">
                Conversational AI chatbot for customer support with NLP and
                real-time responses.
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                {["Python", "FastAPI", "OpenAI API", "Socket.io"].map(
                  (tech) => (
                    <span
                      key={tech}
                      className="bg-blue-500/10 text-blue-400 py-1 px-3 rounded-full text-sm mr-2 hover:bg-blue-500/20 hover:shadow-[0_2px_8px_rgba(59,130,246,0.3)] transition"
                    >
                      {tech}
                    </span>
                  )
                )}
              </div>
              <div className="flex justify-between items-center">
                <a
                  href="#"
                  className="text-blue-400 hover:text-blue-300 transition-colors my-4"
                >
                  View Project 🡆
                </a>
              </div>
            </div>

            {/* Project 4 */}
            <div className="p-6 rounded-xl border border-white/10 hover:-translate-y-1 hover:border-blue-500/30 hover:shadow-[0px_2px_rgba(59,130,246,0.1)] transition-all">
              <h3 className="text-xl font-bold mb-2">Cybersecurity Toolkit</h3>
              <p className="text-gray-400 mb-4">
                A set of security tools for scanning vulnerabilities, monitoring
                logs, and protecting apps.
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                {["Node.js", "Express", "PostgreSQL", "JWT"].map((tech) => (
                  <span
                    key={tech}
                    className="bg-blue-500/10 text-blue-400 py-1 px-3 rounded-full text-sm mr-2 hover:bg-blue-500/20 hover:shadow-[0_2px_8px_rgba(59,130,246,0.3)] transition"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <div className="flex justify-between items-center">
                <a
                  href="#"
                  className="text-blue-400 hover:text-blue-300 transition-colors my-4"
                >
                  View Project 🡆
                </a>
              </div>
            </div>
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
};
