import { FaGithub, FaLinkedin } from "react-icons/fa";
import { FaEnvelope, FaPhone, FaFileArrowDown } from "react-icons/fa6";
import LinkedinPFP from "../assets/LinkedinPFP.png";
import Resume from "../assets/Resume - Satvik Malneedi.pdf";

function Contact() {
    return (
        <footer id="Contact" className="relative min-h-[50vh] w-full bg-palette5 flex flex-col items-center justify-center text-center px-6 py-12 shadow-xl font-mona">
            <img
                src={LinkedinPFP}
                alt="Satvik Malneedi"
                width="128"
                height="128"
                className="w-32 h-32 rounded-full object-cover shadow-lg border-4 border-white mb-4"
                loading="lazy"
                decoding="async"
            />
            <h2 className="text-2xl font-bold text-white">Satvik Malneedi</h2>
            <p className="text-gray-400">Computer Engineering (BS/MS) @ Georgia Tech | Prev @ IBM</p>
            <p className="text-palette1 mt-1">Open to RTL, ASIC, and physical design roles.</p>
            <address className="mt-4 not-italic flex flex-col items-center gap-1 text-lg text-white font-medium">
                <a href="mailto:smalneedi6@gatech.edu" className="flex items-center gap-2 hover:text-palette1 transition-colors">
                    <FaEnvelope aria-hidden="true" /> smalneedi6@gatech.edu
                </a>
                <a href="mailto:samalneedi@gmail.com" className="flex items-center gap-2 hover:text-palette1 transition-colors">
                    <FaEnvelope aria-hidden="true" /> samalneedi@gmail.com
                </a>
                <a href="tel:+15183686149" className="flex items-center gap-2 hover:text-palette1 transition-colors">
                    <FaPhone aria-hidden="true" /> (518) 368-6149
                </a>
            </address>
            <div className="flex items-center space-x-6 mt-5">
                <a href="https://github.com/satvikmalneedi" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="text-gray-300 hover:text-white text-3xl navbar-elements">
                    <FaGithub />
                </a>
                <a href="https://www.linkedin.com/in/satvikmalneedi/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-blue-500 hover:text-blue-400 text-3xl navbar-elements">
                    <FaLinkedin />
                </a>
                <a href={Resume} target="_blank" rel="noopener noreferrer" aria-label="Resume (PDF)" className="flex items-center gap-2 text-white border border-white rounded-md px-3 py-1 text-base navbar-elements">
                    <FaFileArrowDown aria-hidden="true" /> Resume
                </a>
            </div>
            <p className="text-gray-500 text-sm mt-8">© {new Date().getFullYear()} Satvik Malneedi</p>
        </footer>
    );
}

export default Contact;
