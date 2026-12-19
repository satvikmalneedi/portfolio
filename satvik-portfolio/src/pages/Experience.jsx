import { motion } from "framer-motion";
import { FaBuilding, FaChalkboardUser, FaGraduationCap } from "react-icons/fa6";
import { LuMicrochip } from "react-icons/lu";
import AccordionSection from "../components/AccordionSection";
import SUNYAlbany from "../assets/SUNYAlbanyLogo.webp";

// Simple icon tile used where there is no logo image.
function LogoTile({ icon: Icon, label }) {
    return (
        <div className="flex flex-col items-center gap-2 mt-2 text-gray-100" aria-hidden="true">
            <Icon className="text-6xl" />
            <span className="text-sm font-semibold tracking-wide text-center">{label}</span>
        </div>
    );
}

const experience = [
    {
        location: "IBM",
        mode: "Albany, NY",
        date: "May 2026 – August 2026",
        position: "Hardware Engineer – Semiconductor Intern",
        bullets: [
            "Led development of an HDBSCAN clustering pipeline to classify wafer fusion-bonding process traces across 6 sensor channels using Dynamic Time Warping (DTW) and feature-based distance metrics, with 95% accuracy (2σ).",
            "Correlated clustered process signatures with nanometer-scale wafer Overlay metrology measurements (3σ), automatically classifying process quality and identifying anomalous manufacturing behavior.",
            "Established groundwork for Advanced Process Control (APC) feedback and Design for Manufacturability (DFM) optimization, projected to save ~$100k annually once implemented.",
        ],
        tags: ["Python", "HDBSCAN", "Dynamic Time Warping", "Semiconductor Manufacturing", "Overlay Metrology", "APC / DFM"],
        link: "https://research.ibm.com/",
        logo: <LogoTile icon={FaBuilding} label="IBM" />,
    },
    {
        location: "Silicon Jackets",
        mode: "Atlanta, GA",
        date: "August 2025 – Present",
        position: "Digital Design Engineer",
        bullets: [
            "Directed the design and implementation of the Cache (Core) to AXI module, designing the architecture RTL for the 3rd-iteration tapeout and supporting memory transactions through the AXI4 manager.",
            "Collaborated with verification engineers to define architectural behavior, interface requirements, and corner cases, designing the module with testability and functional coverage in mind.",
            "Coordinated design of an issue/fire stage for an eventual superscalar, out-of-order RISC-V processor, developing control logic for instruction selection, operand readiness, and execution-unit dispatch.",
            "Designed and implemented SystemVerilog RTL for a 6-stage base-ISA RISC-V SoC with 4KB DFFRAM, a global branch predictor, a set-associative BTB, and a store buffer.",
        ],
        tags: ["SystemVerilog", "RISC-V", "AXI4", "Computer Architecture", "Tapeout"],
        logo: <LogoTile icon={LuMicrochip} label="Silicon Jackets" />,
    },
    {
        location: "Silicon Jackets",
        mode: "Atlanta, GA",
        date: "August 2024 – June 2025",
        position: "Physical Design Engineer",
        bullets: [
            "Used Cadence Genus for synthesis and Innovus for place-and-route to meet performance, power, and area targets.",
            "Automated design-flow tasks with Tcl scripting, streamlining the flow and ensuring proper timing and power optimization.",
        ],
        tags: ["Cadence Genus", "Cadence Innovus", "Tcl", "PPA Optimization"],
        logo: <LogoTile icon={LuMicrochip} label="Silicon Jackets" />,
    },
    {
        location: "Georgia Tech",
        mode: "Atlanta, GA",
        date: "January 2026 – Present",
        position: "Undergraduate Teaching Assistant",
        bullets: [
            "Digital System Design (August 2026 – Present).",
            "Digital Design Lab, ECE 2031 (January – May 2026): guided students through digital logic labs and projects using Intel Quartus Prime, FPGAs, oscilloscopes, and VHDL.",
        ],
        tags: ["VHDL", "Intel Quartus Prime", "FPGA", "Oscilloscope", "Teaching"],
        link: "https://ece.gatech.edu/",
        logo: <LogoTile icon={FaChalkboardUser} label="Georgia Tech ECE" />,
    },
    {
        location: "University at Albany (SUNY)",
        mode: "Albany, NY",
        date: "June 2021 – September 2022",
        position: "Data Science Intern",
        bullets: [
            "Used Python (Pandas, Matplotlib) to analyze real-world cybersecurity data from the VERIS (Vocabulary for Event Recording and Incident Sharing) database to identify key security incident patterns.",
            "Investigated incident types and their impact, creating threat landscapes for various institutions (banks, retail, insurance).",
        ],
        tags: ["Python", "Pandas", "Matplotlib", "Jupyter"],
        link: "https://www.albany.edu/cehc/faculty/unal-tatar",
        logo: SUNYAlbany,
    },
];

const education = {
    location: "Georgia Institute of Technology",
    mode: "Atlanta, GA",
    date: "August 2024 – Present",
    position: "B.S. Computer Engineering (GPA 4.0) · M.S. Electrical & Computer Engineering (BS/MS)",
    bullets: [
        "B.S. in Computer Engineering, GPA 4.0, expected May 2027.",
        "M.S. in Electrical and Computer Engineering (BS/MS Program), expected May 2028.",
        "VLSI Design Theory to Tapeout (Apple NSI): Apple-sponsored course covering the full RTL-to-GDSII flow, from architecture and RTL through verification, synthesis, place-and-route, tapeout, and post-silicon validation.",
        "Advanced Computer Architecture: in-order and out-of-order superscalar microarchitecture, branch prediction, Tomasulo's algorithm, reorder buffers, memory hierarchy, and performance/power tradeoffs.",
        "Advanced VLSI Systems: static/dynamic CMOS logic, sequential elements, SRAM/DRAM, PPA and timing analysis, with hands-on Cadence schematic, layout, DRC/LVS, synthesis, and place-and-route.",
    ],
    tags: ["RTL-to-GDSII", "Computer Architecture", "VLSI", "Cadence", "Synopsys"],
    link: "https://www.gatech.edu/",
    logo: <LogoTile icon={FaGraduationCap} label="Georgia Tech" />,
};

const headingProps = {
    initial: { opacity: 0, y: 40 },
    whileInView: { opacity: 1, y: 0 },
    transition: { duration: 0.6, ease: "easeInOut" },
    viewport: { once: true },
    className: "text-[min(9vh,14vw)] font-mona text-center font-bold gradient-rgb z-50 mt-10 rounded-sm px-2",
    style: { WebkitTextStroke: '0.75px #ffffff', textShadow: '0 0 6px' },
};

function toTags(labels) {
    return labels.map((label) => ({ label }));
}

function Experience() {
    return (
        <section className="pb-[25vh] bg-palette6 flex items-center justify-center relative -mt-10 flex-col" id="Experience">
            <motion.h2 {...headingProps}>Experience</motion.h2>
            <motion.div
                initial={{ y: 50 }}
                whileInView={{ y: 0 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                viewport={{ once: true }}
            >
                {experience.map(({ tags, ...job }) => (
                    <AccordionSection key={`${job.location}-${job.position}`} {...job} tags={toTags(tags)} />
                ))}
            </motion.div>

            <motion.h2 {...headingProps}>Education</motion.h2>
            <motion.div
                initial={{ y: 50 }}
                whileInView={{ y: 0 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                viewport={{ once: true }}
            >
                <AccordionSection {...education} tags={toTags(education.tags)} />
            </motion.div>
        </section>
    );
}
export default Experience;
