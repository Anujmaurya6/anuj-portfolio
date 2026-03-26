const skillIcons = {
  "JavaScript": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
  "React": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
  "Node.js": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
  "Express": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg",
  "MongoDB": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
  "PostgreSQL": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
  "Git": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
  "Tailwind CSS": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg",
  "MySQL": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
  "Spring Boot": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original-wordmark.svg",
  "Java": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg",
  "Next.js": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
  "GitHub": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg"
};

// 🔥 Strong skills
const PRIMARY_STACK = [
  "React",
  "Next.js",
  "Spring Boot",
  "MySQL",
  "Git",
  "GitHub",
  "Java"
];

const SkillsSection = () => {
  return (
    <section id="skills" className="py-20 bg-zinc-950/70">
      <div className="max-w-6xl mx-auto px-5 sm:px-6">

        {/* Header */}
        <div className="mb-14 text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-3">
            Skill <span className="text-orange-400">Expertise</span>
          </h2>
          <p className="text-zinc-400 text-base sm:text-lg">
            Core stack highlighted • Backend + Full Stack focus
          </p>
        </div>

        {/* Grid */}
        <div className="
          grid gap-6
          grid-cols-2
          sm:grid-cols-3
          md:grid-cols-4
          lg:grid-cols-5
        ">
          {Object.keys(skillIcons).map((skill) => {
            const isPrimary = PRIMARY_STACK.includes(skill);

            return (
              <div
                key={skill}
                className={`
                  group relative rounded-xl p-4 sm:p-5
                  transition-all duration-300
                  hover:-translate-y-2 hover:shadow-lg
                  ${
                    isPrimary
                      ? "bg-zinc-900 border border-orange-500/50 shadow-orange-500/20"
                      : "bg-zinc-900/60 border border-zinc-800"
                  }
                `}
              >
                {/* glow */}
                {isPrimary && (
                  <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-orange-500/10 to-transparent opacity-0 group-hover:opacity-100 transition" />
                )}

                <div className="relative z-10 flex flex-col items-center gap-3">
                  
                  {/* icon */}
                  <div
                    className={`
                      flex items-center justify-center rounded-lg
                      w-12 h-12 sm:w-14 sm:h-14
                      ${
                        isPrimary
                          ? "bg-orange-500/15 ring-1 ring-orange-500/40"
                          : "bg-zinc-800/60"
                      }
                    `}
                  >
                    <img
                      src={skillIcons[skill]}
                      alt={skill}
                      className="w-full h-full object-contain"
                    />
                  </div>

                  {/* name */}
                  <span
                    className={`text-xs sm:text-sm font-medium text-center ${
                      isPrimary ? "text-orange-400" : "text-zinc-300"
                    }`}
                  >
                    {skill}
                  </span>

                  {/* badge */}
                  {isPrimary && (
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-orange-500/20 text-orange-300">
                      Primary
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-10">
          <p className="text-zinc-500 text-sm sm:text-base">
            Depth over noise • Real-world project driven skills
          </p>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
