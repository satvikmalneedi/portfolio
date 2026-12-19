import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import FolioWebsite from "../assets/FolioWebsite.webp";
import RiscvEmulator from "../assets/riscvemulator.webp";
import { SystolicArrayDiagram, SramDiagram, AddingComputerDiagram, SecuritySystemDiagram } from "../components/ProjectDiagrams.jsx";


// Each project has either an `image` (imported asset URL) or a `visual` (React element).
// `link` is optional; the button is hidden when it's missing.
const projects = [
  {
    title: "Systolic Array MMU (Tapeout)",
    meta: "SystemVerilog · TSMC 65GP · November 2026",
    description: "A parameterized, weight-stationary 4×4 systolic array with hardware tiling for matrices up to 64×64, plus a custom ReLU output stage that makes it an inference-ready ML accelerator. Includes Memory, External, and BIST (LFSR + signature analysis) modes, verified against a bit-accurate model at behavioral, post-synthesis, and post-APR levels. Closed timing at 125 MHz (worst-case corner) in a 172.8 × 259.2 µm area for tapeout.",
    visual: <SystolicArrayDiagram />,
  },
  {
    title: "Full-Custom SRAM Design",
    meta: "Cadence Virtuoso · FreePDK45 · SPICE · October 2026",
    description: "A 64×8-bit (16 × 32) full-custom SRAM in 45nm targeting 1.0 GHz at 0.8 V: cell array, 4:1 column mux, read/write circuits, 4-to-16 row decoder with word-line generation, 2-to-4 column decoder, and master-slave flip-flop address/data registers. Power optimized through supply-voltage scaling, with the final layout verified by parasitic-extracted (PEX) simulation.",
    visual: <SramDiagram />,
  },
  {
    title: "CMOS VLSI Design & 4-bit Adding Computer",
    meta: "Cadence Virtuoso · FreePDK45 · SPICE · April 2026",
    description: "Designed and simulated CMOS inverter, NAND2, XOR2, full-adder, D flip-flop, and 4-bit register/adder circuits in 45nm, analyzing delay, power, and transistor sizing. Built standard-cell layouts in Cadence Virtuoso, resolving DRC/LVS violations (gate abutment, wells, power rails), then integrated the gates into a synchronous 4-bit adding computer and characterized its maximum operating frequency, VDD dependence, and subthreshold leakage.",
    visual: <AddingComputerDiagram />,
  },
  {
    title: "ML-Embedded Security System",
    meta: "ESP32-S3 · ESP32-CAM · C/C++ · April 2026",
    description: "A real-time embedded security system integrating an ESP32-S3, ultrasonic sensor, servo motor, and ESP32-CAM for autonomous object detection and classification. Multithreaded firmware runs concurrent sensor acquisition, omnidirectional servo scanning, ML inference, and real-time alarm/laser control across the dual-core microcontroller, with an on-device ML classifier deployed on the ESP32-CAM and Wi-Fi connectivity.",
    visual: <SecuritySystemDiagram />,
  },
  {
    title: "RISC-V Python Emulator",
    meta: "Python · RISC-V Assembly",
    description: "A Python-based RISC-V emulator supporting .s files, .data/.text segments, directives, and xN register naming. Includes an interactive debugger and CLI tools for assembling, running, and inspecting programs.",
    image: RiscvEmulator,
    link: "https://github.com/satvikmalneedi/riscv-emulator"
  },
  {
    title: "Folio Website",
    meta: "React · Tailwind CSS · Three.js",
    description: "This portfolio website, built with React and Tailwind CSS and libraries such as Motion and Three.js for a responsive, visually engaging design that showcases my projects, skills, and experience.",
    image: FolioWebsite,
    link: "https://github.com/satvikmalneedi/portfolio"
  },
];

const n = projects.length;

// Build scroll range pairs for each project outside the component so the
// hook call count is always the same (Rules of Hooks).
function buildRanges() {
  return projects.map((_, index) => {
    const isFirst = index === 0;
    const isLast = index === n - 1;

    // text opacity range
    const fadeIn = Math.max(0, (index - 0.1) / n);
    const startFull = index / n;
    const endFull = isLast ? 1 : (index + 0.8) / n;
    const fadeOut = isLast ? 1 : Math.min(1, (index + 0.9) / n);
    const txtInputRange = isFirst
      ? [endFull, fadeOut]
      : isLast
      ? [fadeIn, startFull]
      : [fadeIn, startFull, endFull, fadeOut];
    const txtOutputRange = isFirst
      ? [1, 0]
      : isLast
      ? [0, 1]
      : [0, 1, 1, 0];

    // Image and text share the same schedule so they always switch together.
    return {
      imgInputRange: txtInputRange,
      imgOutputRange: txtOutputRange,
      txtInputRange,
      txtOutputRange,
    };
  });
}

const ranges = buildRanges();

// Per-project sub-component so hooks are called unconditionally at the top level.
function ProjectImage({ project, index, scrollYProgress, isActive }) {
  const { imgInputRange, imgOutputRange } = ranges[index];
  const opacity = useTransform(scrollYProgress, imgInputRange, imgOutputRange);
  return (
    <motion.div
      className={`project-media absolute mb-3 md:mt-0 max-w-[50vh] md:max-w-none mt-28 shadow-2xl hover:scale-105 hover:rotate-[-2deg] hover:cursor-pointer active:scale-100 transition-transform duration-300 ${isActive ? 'pointer-events-auto' : 'pointer-events-none'}`}
      style={{ opacity, '--media-ar': project.visual ? 4 / 3 : 16 / 9 }}
    >
      {project.visual ?? (
        <img
          src={project.image}
          alt={project.title}
          className="w-full rounded-lg border-4 border-gray-200"
          loading="lazy"
          decoding="async"
        />
      )}
      <div className="absolute inset-0 opacity-20 rounded-lg" />
    </motion.div>
  );
}

function ProjectText({ project, index, scrollYProgress, isActive }) {
  const { txtInputRange, txtOutputRange } = ranges[index];
  const opacity = useTransform(scrollYProgress, txtInputRange, txtOutputRange);
  return (
    <motion.div
      className={`absolute text-white md:mt-0 -mt-4 px-6 ${isActive ? 'pointer-events-auto' : 'pointer-events-none'}`}
      style={{ opacity }}
      aria-hidden={!isActive}
    >
      <h3 className="lg:text-4xl md:text-3xl text-2xl font-bold">{project.title}</h3>
      {project.meta && <p className="text-sm text-palette1 mt-2 font-terminal">{project.meta}</p>}
      <p className="lg:text-lg md:text-base text-sm text-gray-300 mt-2 md:mt-4 max-w-md line-clamp-5 md:line-clamp-none">{project.description}</p>
      {project.link && (
        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={isActive ? 0 : -1}
          className="inline-block mt-6 bg-palette2 hover:bg-palette3 hover:scale-105 hover:cursor-pointer active:scale-90 text-white font-semibold py-2 px-5 rounded-full shadow-md transition duration-300"
        >
          Open Project
        </a>
      )}
    </motion.div>
  );
}

function Projects() {
  const containerRef = useRef(null);
  const [activeProject, setActiveProject] = useState(0);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  useEffect(() => {
    const unsubscribe = scrollYProgress.on("change", (value) => {
      const projectIndex = Math.min(n - 1, Math.floor(value * n));
      setActiveProject((prev) => (prev !== projectIndex ? projectIndex : prev));
    });
    return () => unsubscribe();
  }, [scrollYProgress]);

  return (
    <section ref={containerRef} id="Projects" className="font-mona relative bg-palette6" style={{ height: `${n * 100}vh` }}>
      <div className="sticky top-0 flex md:flex-row flex-col h-screen items-center justify-between px-12 md:pt-[calc(15vh+3.5rem)]">
        <motion.h2
          initial={{opacity: 0, y: 40}} 
          whileInView={{ opacity: 1, y: 0}} 
          transition={{duration: 0.6, ease: "easeInOut"}} 
          viewport={{once: true}} 
          className="absolute top-[.5vw] text-[min(10vh,16vw)] font-mona w-[95vw] text-center font-bold gradient-rgb z-50 mt-10 rounded-sm px-2"
          style={{WebkitTextStroke: '0.75px #ffffff', textShadow: '0 0 6px'}}
        >
          Projects
        </motion.h2>

        <div className="md:w-3/5 w-full relative h-full flex items-center justify-center">
          {projects.map((project, index) => (
            <ProjectImage
              key={project.title}
              project={project}
              index={index}
              scrollYProgress={scrollYProgress}
              isActive={activeProject === index}
            />
          ))}
        </div>

        <div className="md:w-2/5 w-full h-full flex flex-col justify-center">
          {projects.map((project, index) => (
            <ProjectText
              key={project.title}
              project={project}
              index={index}
              scrollYProgress={scrollYProgress}
              isActive={activeProject === index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
