import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, EffectCoverflow } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/effect-coverflow";
import { motion } from "framer-motion";
import { IoPeopleSharp, IoCodeSlashOutline, IoHardwareChipOutline } from "react-icons/io5";
import { GiLogicGateNor, GiCpu } from "react-icons/gi";
import { SiC, SiJavascript, SiTailwindcss, SiRiscv, SiGnubash, SiOpencv, SiCmake,
        SiRaspberrypi, SiEspressif, SiArm, SiIntel, SiRedhat, SiJupyter } from "react-icons/si";
import { FaComputer, FaChalkboardUser, FaPeopleCarryBox, FaWaveSquare } from "react-icons/fa6";
import { FaJava, FaPython, FaReact, FaGitAlt, FaUbuntu, FaDocker, FaMicrochip, FaMemory } from "react-icons/fa";
import { MdPhoneInTalk } from "react-icons/md";
import { LuBicepsFlexed, LuBrain, LuSpeech, LuCircuitBoard, LuLayers, LuTerminal, LuActivity, LuRadio } from "react-icons/lu";

import Card from "../components/Card";

const cards = [
    {
        title: "Chip Design",
        description: "RTL, ASIC, and physical design across the full RTL-to-GDSII flow: from architecture and SystemVerilog RTL through verification, synthesis, place-and-route, and tapeout. Driven to build silicon that balances performance, power, and area.",
        image: <IoHardwareChipOutline className="size-[18vw] max-w-52 max-h-52" />,
        techStack: [
            { name: "SystemVerilog / Verilog", icon: <FaComputer className="text-green-400" /> },
            { name: "VHDL", icon: <GiLogicGateNor className="text-red-500" /> },
            { name: "RTL-to-GDSII", icon: <LuLayers className="text-teal-400" /> },
            { name: "Cadence Virtuoso", icon: <GiCpu className="text-yellow-400" /> },
            { name: "Cadence Genus", icon: <GiCpu className="text-yellow-400" /> },
            { name: "Cadence Innovus", icon: <GiCpu className="text-yellow-400" /> },
            { name: "Computer Architecture", icon: <SiRiscv className="text-amber-400" /> },
            { name: "Full-Custom SRAM", icon: <FaMemory className="text-sky-400" /> },
            { name: "Intel Quartus Prime", icon: <SiIntel className="text-blue-400" /> },
            { name: "KLA 5DA", icon: <LuActivity className="text-rose-400" /> },
            { name: "IBM SiView", icon: <FaMicrochip className="text-blue-300" /> },
        ],
    },
    {
        title: "Hardware & Embedded",
        description: "Hands-on with FPGAs, microcontrollers, and lab equipment: bringing designs up on real hardware, debugging with scopes and logic analyzers, and wiring systems together over standard interfaces and protocols.",
        image: <LuCircuitBoard className="size-[18vw] max-w-52 max-h-52" />,
        techStack: [
            { name: "FPGA (Cyclone V SX SoC)", icon: <FaMicrochip className="text-teal-500" /> },
            { name: "Oscilloscope", icon: <FaWaveSquare className="text-lime-400" /> },
            { name: "Logic Analyzer", icon: <LuActivity className="text-orange-400" /> },
            { name: "ESP32", icon: <SiEspressif className="text-red-500" /> },
            { name: "Raspberry Pi", icon: <SiRaspberrypi className="text-pink-500" /> },
            { name: "mBed", icon: <SiArm className="text-sky-400" /> },
            { name: "JTAG / I2C / SPI / UART", icon: <LuCircuitBoard className="text-emerald-400" /> },
            { name: "CAN / Bluetooth / WiFi", icon: <LuRadio className="text-violet-400" /> },
        ],
    },
    {
        title: "Software Engineering",
        description: "I write software that is efficient, reliable, and maintainable, from design-flow automation and data pipelines to tools like emulators and the web.",
        image: <IoCodeSlashOutline className="size-[18vw] max-w-52 max-h-52" />,
        techStack: [
            { name: "Python", icon: <FaPython className="text-white" /> },
            { name: "C", icon: <SiC className="text-blue-500" /> },
            { name: "Java", icon: <FaJava className="text-[#5382a1]" /> },
            { name: "RISC-V Assembly", icon: <SiRiscv className="text-amber-400" /> },
            { name: "C#", icon: <IoCodeSlashOutline className="text-purple-400" /> },
            { name: "Tcl/Tk", icon: <LuTerminal className="text-gray-200" /> },
            { name: "Bash", icon: <SiGnubash className="text-gray-200" /> },
            { name: "Linux (Ubuntu, RHEL)", icon: <><FaUbuntu className="text-orange-500" /><SiRedhat className="text-red-600" /></> },
            { name: "Git / GitHub", icon: <FaGitAlt className="text-orange-400" /> },
            { name: "CMake", icon: <SiCmake className="text-blue-400" /> },
            { name: "Docker", icon: <FaDocker className="text-blue-500" /> },
            { name: "MATLAB", icon: <LuActivity className="text-orange-500" /> },
            { name: "OpenCV", icon: <SiOpencv className="text-green-500" /> },
            { name: "Jupyter", icon: <SiJupyter className="text-orange-400" /> },
            { name: "JavaScript", icon: <SiJavascript className="text-yellow-400" /> },
            { name: "React", icon: <FaReact className="text-blue-400" /> },
            { name: "Tailwind CSS", icon: <SiTailwindcss className="text-blue-400" /> },
        ],
    },
    {
        title: "Interpersonal",
        description: "Above all, what matters most to me is applying my skills in a collaborative environment. I value the ability to lead and listen simultaneously, building ideas alongside my peers and helping others learn as a teaching assistant.",
        image: <IoPeopleSharp className="size-[18vw] max-w-52 max-h-52" />,
        techStack: [
            { name: "Leadership", icon: <LuSpeech className="text-lime-600" /> },
            { name: "Teaching & Mentoring", icon: <FaChalkboardUser className="text-sky-400" /> },
            { name: "Collaboration", icon: <FaPeopleCarryBox className="text-indigo-400" /> },
            { name: "Critical Thinking", icon: <LuBrain className="text-rose-700" /> },
            { name: "Adaptability", icon: <LuBicepsFlexed className="text-amber-600" /> },
            { name: "Communication", icon: <MdPhoneInTalk className="text-blue-600" /> },
        ],
    },
];

function Skills() {
    return (
        <section id="Skills" className="font-mona relative min-h-screen w-full bg-palette6 flex items-center justify-center overflow-hidden pt-8">
            <motion.h2 initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: "easeInOut" }} viewport={{ once: true }}
                className="absolute top-[.5vw] text-[min(10vh,16vw)] font-mona font-bold gradient-rgb z-50 mt-10 rounded-sm px-2"
                style={{ WebkitTextStroke: '0.75px #ffffff', textShadow: '0 0 6px' }}>
                My Skills
            </motion.h2>
            <motion.div initial={{ opacity: 0, y: -40 }} whileInView={{ opacity: 0.1, y: 0 }} transition={{ duration: 1, ease: "easeInOut" }} viewport={{ once: true }}
                aria-hidden="true"
                className="absolute text-center font-mona lg:text-[25vw] text-[75vw] text-white italic opacity-5 whitespace-nowrap select-none">
                Expertise
            </motion.div>

            <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 1, ease: "easeInOut" }} viewport={{ once: true }} className="relative z-20 w-full">
                <Swiper
                    modules={[Navigation, Pagination, EffectCoverflow]}
                    effect="coverflow"
                    centeredSlides={true}
                    slidesPerView={1.3}
                    navigation={true}
                    pagination={{ clickable: true }}
                    loop={false}
                    coverflowEffect={{
                        rotate: 0,
                        stretch: 50,
                        depth: 200,
                        slideShadows: false
                    }}
                    className="skills-swiper items-center pb-10"
                >
                    {cards.map((card) => (
                        <SwiperSlide key={card.title} className="ghost-slide pt-10 my-10">
                            <Card color1="#0a0a0a" color2="#0f172a" {...card} />
                        </SwiperSlide>
                    ))}
                </Swiper>
            </motion.div>
        </section>
    );
}

export default Skills;
