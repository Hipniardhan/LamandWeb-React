import { useEffect, useRef, useState } from "react";

function App() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");

  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > window.innerHeight * 0.8);

      const sections = ["home", "about"];
      let current = "home";
      sections.forEach((id) => {
        const el = sectionRefs.current[id];
        if (el && window.scrollY >= el.offsetTop - 100) {
          current = id;
        }
      });
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string,
  ) => {
    e.preventDefault();
    sectionRefs.current[id]?.scrollIntoView({ behavior: "smooth" });
  };

  const navClass = (id: string) =>
    active === id
      ? "text-amber-500 font-bold"
      : scrolled
        ? "text-gray-900"
        : "text-white";

  const stats = [
    {
      value: "3+",
      label: "Shipped Projects",
    },
    {
      value: "98%",
      label: "Client Satisfaction",
    },
    {
      value: "100%",
      label: "Mobile-First & Responsive",
    },
  ];

  return (
    <>
      <div
        className={`navbar fixed top-0 right-0 left-0 z-50 transition-all duration-300 ${
          scrolled ? "bg-white/80 backdrop-blur-md shadow-md" : "bg-transparent"
        }`}
      >
        <div className="flex-1">
          <a
            className={`btn btn-ghost btn-disabled text-2xl pl-10 font-bold transition-colors duration-300 ${
              scrolled ? "text-cyan-600" : "text-cyan-500"
            }`}
          >
            LamandWeb
          </a>
        </div>
        <div className="flex-none">
          <ul
            className={`menu menu-horizontal px-7 transition-colors duration-300 ${
              scrolled ? "text-gray-900" : "text-white"
            }`}
          >
            <li>
              <a
                href="#home"
                onClick={(e) => handleNavClick(e, "home")}
                className={navClass("home")}
              >
                Home
              </a>
            </li>
            <li>
              <a
                href="#about"
                onClick={(e) => handleNavClick(e, "about")}
                className={navClass("about")}
              >
                About Us
              </a>
            </li>
            <li>
              <a>Service</a>
            </li>
            <li>
              <a>Portofolio</a>
            </li>
            <li>
              <a>Testimoni</a>
            </li>
            <li>
              <a>Contact</a>
            </li>
          </ul>
        </div>
      </div>
      <section
        id="home"
        ref={(el) => {
          sectionRefs.current.home = el;
        }}
      >
        <div
          className=" relative hero min-h-screen"
          style={{
            backgroundImage:
              "url(https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_Ga52YXoqa3Y3Mz_dxuE_VY5UzA_AtlPzYoWt1PKAcw&s=10)",
          }}
        >
          <div className="hero-overlay bg-black/70"></div>
          <div className="hero-content text-neutral-content text-center">
            <div className="max-w-md">
              <h1 className="mb-5 text-5xl font-bold">
                Web <span className="text-cyan-200">Development</span> &
                <span className="text-cyan-200"> Digital</span> Solutions
              </h1>
              <h3 className="mb-5 text-2xl font-semibold">
                Build <span className="text-amber-200">Modern Websites</span>{" "}
                That Earn Trust
              </h3>
              <p className="mb-5">
                We help brands and growing businesses launch fast, responsive
                websites with minimalist design built to convert.
              </p>
              <button className="btn btn-warning text-white px-7 rounded-2xl tracking-wider">
                Contact Team
              </button>
            </div>
          </div>
        </div>
      </section>
      <section
        id="about"
        ref={(el) => {
          sectionRefs.current.about = el;
        }}
      >
        <div className="relative min-h-screen flex flex-col items-center pt-25 pb-15 justify-center gap-6 px-10">
          <h1 className="text-center font-black text-4xl">
            ABOUT <span className="text-cyan-600">LAMANDWEB</span>
          </h1>
          <p className="text-center font-light max-w-4xl text-3xl">
            <span className="font-semibold text-amber-500">
              innovative digital solutions
            </span>
            , we partner with growing businesses to drive measurable impact
            strengthening local economies, creating digital opportunities,
            empowering communities, and building a more sustainable future.
          </p>
          <div className="hero-content flex-col gap-10 mt-3 lg:flex-row-reverse">
            <img
              alt="Tailwind CSS hero component"
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ2Spv_MzCItdZyMunBevHuRHU42jC1FThnhwew7kwKoA&s=10"
              className="max-w-3xl rounded-lg"
            />
            <div>
              <h1 className="text-4xl font-bold">
                Build for Speed <br />&{" "}
                <span className="text-amber-500">Modern</span> Standards
              </h1>
              <p className="py-6">
                Every website we ship is engineered with clean code, responsive
                layouts, and SEO-friendly structure to ensure your brand
                performs seamlessly across all devices.
              </p>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                {stats.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-2xl border border-slate-300 bg-amber-50/40 p-6 transition hover:border-cyan-200 hover:bg-amber-50/70"
                  >
                    <p className=" font-bold tracking-tight text-cyan-600 md:text-4xl">
                      {item.value}
                    </p>
                    <p className="mt-2 text-sm font-bold text-slate-600">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default App;
