import { useState, useEffect, useRef } from "react";
import { Typewriter } from "react-simple-typewriter";
import Resume from "../assets/Resume - Satvik Malneedi.pdf";

const Terminal = () => {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState(["Welcome to My Website. Type 'help' for a list of commands."]);
  const [showTerminal, setShowTerminal] = useState(false);
  const terminalRef = useRef(null);
  const inputRef = useRef(null);

  const [commands] = useState({
    help: "Available commands: help, clear, about, now, resume, contact, cd [home|skills|projects|experience|contact]",
    clear: () => setHistory([]),
    about: "I'm Satvik Malneedi, a Computer Engineering BS/MS student at Georgia Tech (GPA 4.0) focused on RTL, ASIC, and physical design. Previously a Hardware Engineer intern at IBM. Take a look around to learn more about my projects and experience!",
    now: "Digital Design Engineer @ Silicon Jackets, UTA for Digital System Design @ Georgia Tech, and open to RTL, ASIC, and physical design roles.",
    resume: () => {
      window.open(Resume, "_blank", "noopener");
      setHistory((prev) => [...prev, "> resume", "Opening resume..."]);
    },
    contact: "Email: smalneedi6@gatech.edu | LinkedIn: linkedin.com/in/satvikmalneedi | GitHub: github.com/satvikmalneedi",
    cd: (section) => {
      if (!section) {
        setHistory((prev) => [...prev, `> cd`, "Please specify a section name."]);
        return;
      }
      const capitalized = section.charAt(0).toUpperCase() + section.slice(1).toLowerCase();
      const el = document.getElementById(capitalized);

      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
        setHistory((prev) => [...prev, `> cd ${section}`, `Navigating to ${capitalized}...`]);
      } else {
        setHistory((prev) => [...prev, `> cd ${section}`, `Section not found: ${section}`]);
      }
    }
  });

  const handleInput = (e) => setInput(e.target.value);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
  
    const [rawCmd, ...args] = input.trim().split(/\s+/);
    const cmd = rawCmd.toLowerCase();
    const command = Object.hasOwn(commands, cmd) ? commands[cmd] : undefined;
  
    if (typeof command === "function") {
      command(...args);
    } else if (typeof command === "string") {
      setHistory((prevHistory) => [...prevHistory, `> ${input}`, command]);
    } else {
      setHistory((prevHistory) => [...prevHistory, `> ${input}`, `Command not found: ${input}`]);
    }
  
    setInput("");
    setTimeout(() => inputRef.current?.focus(), 0);
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowTerminal(true);
    }, 4500);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [history]);

  return (
    <div ref={terminalRef} className="absolute bg-black text-white p-10 h-[1100px] w-[1840px] overflow-y-auto">
      {!showTerminal && (
        <div className="text-9xl h-screen flex items-center justify-center font-light" style={{ textShadow: "0 0 5px #fff" }}>
          <Typewriter words={["Hey, I'm Satvik.", ""]} cursor="|" autoStart={false} typeSpeed={70} deleteSpeed={40} delaySpeed={2000} />
        </div>
      )}
      {showTerminal && (
        <>
          {history.map((line, index) => (
            <div className="text-6xl font-terminal" key={index}>
              {line}
            </div>
          ))}
          <form onSubmit={handleSubmit} className="flex">
            <span className="text-6xl text-white"> $ </span>
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={handleInput}
              className="font-terminal bg-transparent border-none outline-none text-6xl text-blue-400 ml-1 w-full"
              aria-label="Terminal input"
              autoComplete="off"
              spellCheck={false}
              autoFocus={window.innerWidth > 1024}
            />
          </form>
        </>
      )}
    </div>
  );
};

export default Terminal;