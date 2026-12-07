import { Link } from "react-router-dom";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";

const capabilities = [
  {
    number: "01",
    title: "Edit together",
    description:
      "HTML, CSS, and JavaScript stay synchronized across everyone in the room, including collaborator presence.",
  },
  {
    number: "02",
    title: "See changes as they happen",
    description:
      "A live preview and console keep the result close to the code while you work.",
  },
  {
    number: "03",
    title: "Return to saved rooms",
    description:
      "Room code is saved so you can reopen a project and keep building later.",
  },
  {
    number: "04",
    title: "Take the project with you",
    description:
      "Export your HTML, styles, and script together as a single web page.",
  },
];

const technologyGroups = [
  {
    name: "Frontend",
    technologies: ["React", "Tailwind CSS", "CodeMirror", "Yjs"],
  },
  {
    name: "Backend & realtime",
    technologies: ["Node.js", "Express", "Socket.IO", "MongoDB"],
  },
];

function About() {
  return (
    <div className="flex min-h-screen flex-col bg-[#eaf2ef]">
      <Header />

      <main className="flex-1 bg-gradient-to-b from-[#eaf2ef] via-[#f7f9f7] to-[#edf4f1] px-6 py-12 sm:py-16">
        <div className="mx-auto max-w-6xl">
          <header className="grid gap-10 pb-12 md:grid-cols-[1.1fr_0.9fr] md:items-end md:pb-16">
            <div>
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#237c78]">
                About the product
              </p>
              <h1 className="mb-5 text-4xl font-bold leading-[1.05] tracking-tight text-[#172a32] sm:text-6xl">
                Build web ideas,
                <br />
                together.
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-[#53656b]">
                PeerScript brings a shared HTML, CSS, and JavaScript editor,
                live preview, and room chat into one browser workspace.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  to="/"
                  className="rounded-lg bg-[#172a32] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#29444d]"
                >
                  Explore PeerScript <span aria-hidden="true">→</span>
                </Link>
                <Link
                  to="/scratchpad"
                  className="rounded-lg border border-[#c9dbd5] bg-[#f7f9f7] px-5 py-3 text-sm font-semibold text-[#172a32] transition-colors hover:bg-white"
                >
                  Try the scratchpad
                </Link>
              </div>
            </div>

            <aside className="rounded-2xl bg-[#172a32] p-6 text-white sm:p-8">
              <p className="mb-6 text-xs font-semibold uppercase tracking-[0.16em] text-[#8bd3ca]">
                One shared workflow
              </p>
              <div className="flex flex-wrap gap-2">
                {["HTML", "CSS", "JavaScript"].map((language) => (
                  <span
                    key={language}
                    className="rounded-md border border-[#38515a] bg-[#223941] px-3 py-2 text-sm font-medium text-[#d7e5e3]"
                  >
                    {language}
                  </span>
                ))}
              </div>
              <p className="mt-6 text-lg font-medium leading-7">
                Write together. See the result. Keep the conversation in the
                room.
              </p>
            </aside>
          </header>

          <section className="grid gap-5 border-y border-[#d5e5df] py-8 md:grid-cols-[0.7fr_1.3fr] md:gap-12 md:py-10">
            <h2 className="text-2xl font-semibold tracking-tight text-[#172a32]">
              Why PeerScript?
            </h2>
            <p className="max-w-3xl text-sm leading-7 text-[#53656b] sm:text-base">
              Front-end collaboration can scatter code, preview, and discussion
              across different tools. PeerScript keeps those parts together in
              a room, so a team can move from a rough idea to a working
              prototype without losing the thread.
            </p>
          </section>

          <section className="py-12 sm:py-14">
            <div className="mb-7 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#237c78]">
                  Product capabilities
                </p>
                <h2 className="text-3xl font-bold tracking-tight text-[#172a32]">
                  From first line to finished page.
                </h2>
              </div>
              <p className="max-w-md text-sm leading-6 text-[#53656b]">
                The essential loop for making and sharing small web projects.
              </p>
            </div>

            <div className="grid border-y border-[#d5e5df] sm:grid-cols-2">
              {capabilities.map((capability, index) => (
                <article
                  key={capability.number}
                  className={`border-[#d5e5df] py-5 sm:px-6 ${
                    index > 0 ? "border-t" : ""
                  } ${index === 1 ? "sm:border-t-0" : ""} ${
                    index >= 2 ? "sm:border-t" : ""
                  } ${index % 2 === 1 ? "sm:border-l" : ""} ${
                    index % 2 === 0 ? "sm:pl-0" : "sm:pr-0"
                  }`}
                >
                  <p className="mb-3 font-mono text-xs text-[#237c78]">
                    {capability.number}
                  </p>
                  <h3 className="mb-2 text-lg font-semibold text-[#172a32]">
                    {capability.title}
                  </h3>
                  <p className="max-w-md text-sm leading-6 text-[#53656b]">
                    {capability.description}
                  </p>
                </article>
              ))}
            </div>
          </section>

          <section className="rounded-2xl border border-[#d5e5df] bg-[#e3efeb] p-6 sm:p-8">
            <div className="mb-7 max-w-xl">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#237c78]">
                Engineering notes
              </p>
              <h2 className="text-3xl font-bold tracking-tight text-[#172a32]">
                Built with a focused stack.
              </h2>
            </div>
            <div className="grid gap-8 md:grid-cols-2">
              {technologyGroups.map((group) => (
                <div key={group.name}>
                  <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.12em] text-[#53656b]">
                    {group.name}
                  </h3>
                  <ul className="flex flex-wrap gap-2">
                    {group.technologies.map((technology) => (
                      <li
                        key={technology}
                        className="rounded-md border border-[#c9dbd5] bg-[#f7f9f7] px-3 py-2 text-sm font-medium text-[#172a32]"
                      >
                        {technology}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default About;
