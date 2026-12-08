const technologies = ["React", "Node.js", "Socket.io", "MongoDB"];

const Footer = () => {
  return (
    <footer className="border-t border-[#263b42] bg-[#172a32] py-8 text-white">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <div className="text-center md:text-left">
            <p className="text-lg font-semibold">
              © {new Date().getFullYear()} PeerScript
            </p>
            <p className="mt-1 text-sm text-[#a8b9ba]">
              Collaborate. Code. Create.
            </p>
          </div>

          <div className="flex flex-col items-center md:items-end">
            <p className="mb-2 text-sm text-[#a8b9ba]">Built with</p>
            <ul className="flex flex-wrap justify-center gap-2 text-xs">
              {technologies.map((technology) => (
                <li
                  key={technology}
                  className="rounded-md border border-[#38515a] bg-[#223941] px-2.5 py-1.5 text-[#d7e5e3]"
                >
                  {technology}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
