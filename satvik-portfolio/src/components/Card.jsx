import { memo } from "react";
import Tilt from "react-parallax-tilt";

const Card = memo(function Card({ color1, color2, title, image, description, techStack = []}) {
    return (
        <Tilt className="h-full flex" tiltMaxAngleX={10} tiltMaxAngleY={10} perspective={2000} glareEnable={true} glareMaxOpacity={0}>
            <div 
                style={{ background: `linear-gradient(180deg, ${color1}, ${color2})` }}
                className="w-[90%] max-w-5xl mx-auto flex flex-col justify-center rounded-2xl p-5 md:p-6 shadow-2xl text-white border-white border-4"
            >
                <div className="flex flex-col sm:pt-5 items-center gap-4 sm:gap-5 md:gap-6">
                    <div className="flex flex-col lg:flex-row items-center gap-4 w-full">
                    <div className="lg:w-3/5 flex flex-col justify-center text-center">
                        <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2 sm:mb-3 md:mb-4">{title}</h3>
                        <p className="text-sm sm:text-base md:text-lg" style = {{textShadow: '0 0 2px'}}>{description}</p>
                    </div>
                    
                    <div className="lg:w-2/5 hidden md:flex h-auto items-center justify-center lg:mt-0" aria-hidden="true">{image}</div>
                    </div>
                    <ul className="flex flex-wrap gap-2 sm:gap-3 justify-center" aria-label={`${title} skills`}>
                        {techStack.map(({ name, icon }) => (
                        <li
                            key={name}
                            className="flex navbar-elements items-center gap-2 w-auto bg-white bg-opacity-10 text-white text-[10px] sm:text-xs px-2 sm:px-3 py-1 sm:py-1.5 rounded-full border border-white border-opacity-20"
                        >
                            {name}
                            <span className="text-xl flex gap-1" aria-hidden="true">{icon}</span>
                        </li>
                        ))}
                    </ul>
                </div>
            </div>
        </Tilt>
    );
});

export default Card;