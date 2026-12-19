import { useEffect, useRef } from "react";

function MatrixEffect() {
    const canvasRef = useRef(null);
    const dropsRef = useRef([]);
    const ctxRef = useRef(null);
    const rafIdRef = useRef(null);
    const lastTimeRef = useRef(0);
    const isVisibleRef = useRef(true);

    const initializeCanvas = () => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        ctxRef.current = canvas.getContext("2d");
        const ctx = ctxRef.current;

        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        const columns = Math.floor(canvas.width / 20);
        dropsRef.current = Array(columns).fill(0);

        ctx.fillStyle = "rgba(13, 17, 23, 1)";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
    };

    useEffect(() => {
        initializeCanvas();

        let resizeRaf;
        const resizeHandler = () => {
            cancelAnimationFrame(resizeRaf);
            resizeRaf = requestAnimationFrame(initializeCanvas);
        };
        window.addEventListener("resize", resizeHandler);

        let active = true;
        const frameInterval = 50; // 20 fps target

        const drawMatrix = () => {
            const canvas = canvasRef.current;
            const ctx = ctxRef.current;
            if (!canvas || !ctx) return;

            ctx.fillStyle = "rgba(13, 17, 23, 0.4)";
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            ctx.fillStyle = `hsl(${Math.random() * 360}, 100%, 75%)`;
            ctx.font = "20px font-mona";

            const drops = dropsRef.current;
            for (let i = 0; i < drops.length; i++) {
                const text = Math.random() > 0.5 ? '0' : '1';
                ctx.fillText(text, i * 20, drops[i] * 20);

                if (drops[i] * 20 > canvas.height && Math.random() > 0.95) {
                    drops[i] = 0;
                }
                drops[i]++;
            }
        };

        const loop = (time) => {
            if (!active) return;
            rafIdRef.current = requestAnimationFrame(loop);

            if (!isVisibleRef.current || document.hidden) return;

            if (time - lastTimeRef.current >= frameInterval) {
                lastTimeRef.current = time - ((time - lastTimeRef.current) % frameInterval);
                drawMatrix();
            }
        };

        const timeout = setTimeout(() => {
            lastTimeRef.current = performance.now();
            rafIdRef.current = requestAnimationFrame(loop);
        }, 5000);

        const observer = new IntersectionObserver(([entry]) => {
            isVisibleRef.current = entry.isIntersecting;
        }, { threshold: 0.05 });

        if (canvasRef.current) {
            observer.observe(canvasRef.current);
        }

        return () => {
            active = false;
            clearTimeout(timeout);
            if (rafIdRef.current) cancelAnimationFrame(rafIdRef.current);
            cancelAnimationFrame(resizeRaf);
            window.removeEventListener("resize", resizeHandler);
            observer.disconnect();
        };
    }, []);

    return <canvas ref={canvasRef} className="absolute top-0 left-0 w-full h-full pointer-events-none" />;
}

export default MatrixEffect;
