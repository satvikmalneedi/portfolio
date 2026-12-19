// Lightweight SVG illustrations for hardware projects that don't have screenshots.
// Rendered inline so they cost no extra network requests and stay crisp at any size.

const frame = "w-full h-auto rounded-lg border-4 border-gray-200 bg-[#0b1220]";
const mono = { fontFamily: "Courier Prime, monospace" };

export function SystolicArrayDiagram() {
    const size = 4;
    const cell = 62;
    const gap = 18;
    const x0 = 170;
    const y0 = 90;
    const pes = [];
    for (let r = 0; r < size; r++) {
        for (let c = 0; c < size; c++) {
            const x = x0 + c * (cell + gap);
            const y = y0 + r * (cell + gap);
            pes.push(
                <g key={`${r}-${c}`}>
                    <rect x={x} y={y} width={cell} height={cell} rx="8" fill="#13505B" stroke="#119DA4" strokeWidth="2" />
                    <text x={x + cell / 2} y={y + cell / 2 + 6} textAnchor="middle" fill="#e2e8f0" fontSize="16" style={mono}>
                        PE
                    </text>
                    {c < size - 1 && (
                        <line x1={x + cell} y1={y + cell / 2} x2={x + cell + gap - 3} y2={y + cell / 2} stroke="#94a3b8" strokeWidth="2" markerEnd="url(#sa-arrow)" />
                    )}
                    {r < size - 1 && (
                        <line x1={x + cell / 2} y1={y + cell} x2={x + cell / 2} y2={y + cell + gap - 3} stroke="#94a3b8" strokeWidth="2" markerEnd="url(#sa-arrow)" />
                    )}
                </g>
            );
        }
    }
    const gridW = size * cell + (size - 1) * gap;
    const gridBottom = y0 + size * cell + (size - 1) * gap;

    return (
        <svg viewBox="0 0 640 480" className={frame} role="img" aria-label="Diagram of a 4x4 weight-stationary systolic array with ReLU output stage and BIST">
            <defs>
                <marker id="sa-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M0,0 L10,5 L0,10 z" fill="#94a3b8" />
                </marker>
            </defs>
            <text x="320" y="48" textAnchor="middle" fill="#f8fafc" fontSize="24" fontWeight="700">4×4 Weight-Stationary Systolic Array</text>

            {/* activations entering from the left */}
            {Array.from({ length: size }, (_, r) => (
                <line key={r} x1="70" y1={y0 + r * (cell + gap) + cell / 2} x2={x0 - 4} y2={y0 + r * (cell + gap) + cell / 2} stroke="#119DA4" strokeWidth="2" markerEnd="url(#sa-arrow)" />
            ))}
            <text x="40" y={y0 - 14} fill="#119DA4" fontSize="15" style={mono}>activations</text>

            {/* weights loaded from the top */}
            <text x={x0 + gridW / 2} y={y0 - 14} textAnchor="middle" fill="#fbbf24" fontSize="15" style={mono}>weights (stationary)</text>

            {pes}

            {/* ReLU output stage */}
            <rect x={x0} y={gridBottom + 22} width={gridW} height="40" rx="8" fill="#0C7489" stroke="#119DA4" strokeWidth="2" />
            <text x={x0 + gridW / 2} y={gridBottom + 48} textAnchor="middle" fill="#f8fafc" fontSize="17" style={mono}>ReLU activation → outputs</text>

            {/* side blocks */}
            <rect x="510" y={y0} width="110" height="70" rx="8" fill="#1e293b" stroke="#64748b" strokeWidth="2" />
            <text x="565" y={y0 + 30} textAnchor="middle" fill="#e2e8f0" fontSize="14" style={mono}>Tiling</text>
            <text x="565" y={y0 + 50} textAnchor="middle" fill="#94a3b8" fontSize="12" style={mono}>up to 64×64</text>
            <rect x="510" y={y0 + 100} width="110" height="70" rx="8" fill="#1e293b" stroke="#64748b" strokeWidth="2" />
            <text x="565" y={y0 + 130} textAnchor="middle" fill="#e2e8f0" fontSize="14" style={mono}>BIST</text>
            <text x="565" y={y0 + 150} textAnchor="middle" fill="#94a3b8" fontSize="12" style={mono}>LFSR + MISR</text>
            <rect x="510" y={y0 + 200} width="110" height="70" rx="8" fill="#1e293b" stroke="#64748b" strokeWidth="2" />
            <text x="565" y={y0 + 230} textAnchor="middle" fill="#e2e8f0" fontSize="14" style={mono}>125 MHz</text>
            <text x="565" y={y0 + 250} textAnchor="middle" fill="#94a3b8" fontSize="12" style={mono}>TSMC 65GP</text>
        </svg>
    );
}

export function SramDiagram() {
    const rows = 16;
    const cols = 32;
    const cw = 11;
    const ch = 13;
    const gx = 2;
    const gy = 3;
    const x0 = 180;
    const y0 = 80;
    const cells = [];
    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            cells.push(
                <rect key={`${r}-${c}`} x={x0 + c * (cw + gx)} y={y0 + r * (ch + gy)} width={cw} height={ch} rx="1.5"
                    fill={(r * 7 + c * 3) % 11 === 0 ? "#119DA4" : "#13505B"} />
            );
        }
    }
    const arrW = cols * (cw + gx) - gx;
    const arrH = rows * (ch + gy) - gy;

    return (
        <svg viewBox="0 0 640 480" className={frame} role="img" aria-label="Diagram of a 64x8-bit full-custom SRAM: 16 by 32 cell array, row decoder, column mux, and read/write circuits">
            <text x="320" y="48" textAnchor="middle" fill="#f8fafc" fontSize="24" fontWeight="700">64×8-bit Full-Custom SRAM</text>

            {/* address registers + row decoder */}
            <rect x="30" y={y0} width="60" height={arrH} rx="8" fill="#1e293b" stroke="#64748b" strokeWidth="2" />
            <text x="60" y={y0 + arrH / 2} textAnchor="middle" fill="#e2e8f0" fontSize="13" style={mono} transform={`rotate(-90 60 ${y0 + arrH / 2})`}>addr / data regs</text>
            <rect x="105" y={y0} width="60" height={arrH} rx="8" fill="#0C7489" stroke="#119DA4" strokeWidth="2" />
            <text x="135" y={y0 + arrH / 2} textAnchor="middle" fill="#f8fafc" fontSize="13" style={mono} transform={`rotate(-90 135 ${y0 + arrH / 2})`}>4→16 row decoder</text>

            {cells}
            <text x={x0 + arrW / 2} y={y0 - 12} textAnchor="middle" fill="#94a3b8" fontSize="13" style={mono}>16 rows × 32 columns (6T cells)</text>

            {/* column mux + read/write */}
            <rect x={x0} y={y0 + arrH + 16} width={arrW} height="38" rx="8" fill="#0C7489" stroke="#119DA4" strokeWidth="2" />
            <text x={x0 + arrW / 2} y={y0 + arrH + 41} textAnchor="middle" fill="#f8fafc" fontSize="15" style={mono}>4:1 column mux · 2→4 column decoder</text>
            <rect x={x0} y={y0 + arrH + 66} width={arrW} height="38" rx="8" fill="#1e293b" stroke="#64748b" strokeWidth="2" />
            <text x={x0 + arrW / 2} y={y0 + arrH + 91} textAnchor="middle" fill="#e2e8f0" fontSize="15" style={mono}>sense amps / write drivers → 8-bit I/O</text>

            <text x="320" y="462" textAnchor="middle" fill="#fbbf24" fontSize="14" style={mono}>FreePDK45 · 1.0 GHz @ 0.8 V · PEX-verified</text>
        </svg>
    );
}

// Shared helpers for the block diagrams below.
function Block({ x, y, w, h, title, sub, accent = false }) {
    return (
        <g>
            <rect x={x} y={y} width={w} height={h} rx="8"
                fill={accent ? "#0C7489" : "#1e293b"} stroke={accent ? "#119DA4" : "#64748b"} strokeWidth="2" />
            <text x={x + w / 2} y={y + h / 2 + (sub ? -2 : 5)} textAnchor="middle" fill="#f1f5f9" fontSize="14" style={mono}>{title}</text>
            {sub && <text x={x + w / 2} y={y + h / 2 + 16} textAnchor="middle" fill="#94a3b8" fontSize="11" style={mono}>{sub}</text>}
        </g>
    );
}

function Arrow({ x1, y1, x2, y2, id, both = false }) {
    return (
        <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#94a3b8" strokeWidth="2"
            markerEnd={`url(#${id})`} markerStart={both ? `url(#${id})` : undefined} />
    );
}

function ArrowDef({ id }) {
    return (
        <defs>
            <marker id={id} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M0,0 L10,5 L0,10 z" fill="#94a3b8" />
            </marker>
        </defs>
    );
}

export function AddingComputerDiagram() {
    const fa = [3, 2, 1, 0];
    const faW = 96;
    const faGap = 34;
    const faX0 = 140;
    const faY = 230;
    return (
        <svg viewBox="0 0 640 480" className={frame} role="img" aria-label="Diagram of a synchronous 4-bit adding computer: a ripple-carry chain of four full adders feeding a 4-bit D flip-flop register, built from custom CMOS standard cells">
            <ArrowDef id="ac-arrow" />
            <text x="320" y="48" textAnchor="middle" fill="#f8fafc" fontSize="24" fontWeight="700">Synchronous 4-bit Adding Computer</text>

            <Block x={140} y={90} w={420} h={52} title="4-bit register (D flip-flops)" sub="clk · accumulates sum" accent />

            {fa.map((bit, k) => {
                const x = faX0 + k * (faW + faGap);
                return (
                    <g key={bit}>
                        <Block x={x} y={faY} w={faW} h={64} title={`FA${bit}`} sub="full adder" />
                        {/* register output feeds back into the adder, sum goes back up */}
                        <Arrow x1={x + faW / 2 - 16} y1={142} x2={x + faW / 2 - 16} y2={faY - 3} id="ac-arrow" />
                        <Arrow x1={x + faW / 2 + 16} y1={faY} x2={x + faW / 2 + 16} y2={145} id="ac-arrow" />
                        {k < fa.length - 1 && (
                            <Arrow x1={x + faW + faGap} y1={faY + 32} x2={x + faW + 3} y2={faY + 32} id="ac-arrow" />
                        )}
                    </g>
                );
            })}
            <text x="150" y={faY - 46} fill="#94a3b8" fontSize="11" style={mono}>Q</text>
            <text x="190" y={faY - 46} fill="#94a3b8" fontSize="11" style={mono}>S</text>
            <text x={faX0 + 3 * (faW + faGap) + faW / 2} y={faY + 84} textAnchor="middle" fill="#94a3b8" fontSize="11" style={mono}>carry ←</text>

            <Block x={40} y={faY} w={76} h={64} title="B[3:0]" sub="input" />
            <Arrow x1={116} y1={faY + 32} x2={faX0 - 3} y2={faY + 32} id="ac-arrow" />

            {/* standard-cell library */}
            <text x="320" y="352" textAnchor="middle" fill="#fbbf24" fontSize="14" style={mono}>custom standard cells (layout + DRC/LVS)</text>
            {["INV", "NAND2", "XOR2", "FA", "DFF"].map((cell, i) => (
                <Block key={cell} x={75 + i * 102} y={368} w={86} h={40} title={cell} />
            ))}

            <text x="320" y="452" textAnchor="middle" fill="#94a3b8" fontSize="14" style={mono}>FreePDK45 · Cadence Virtuoso · SPICE (fmax, VDD, leakage)</text>
        </svg>
    );
}

export function SecuritySystemDiagram() {
    const cx = 230;
    const cy = 170;
    const cw = 180;
    const chh = 120;
    return (
        <svg viewBox="0 0 640 480" className={frame} role="img" aria-label="Diagram of an ML-embedded security system: an ESP32-S3 running multithreaded dual-core firmware connected to an ultrasonic sensor, scanning servo, ESP32-CAM running an on-device classifier, alarm and laser outputs, and Wi-Fi">
            <ArrowDef id="ss-arrow" />
            <text x="320" y="48" textAnchor="middle" fill="#f8fafc" fontSize="24" fontWeight="700">ML-Embedded Security System</text>

            {/* main controller */}
            <rect x={cx} y={cy} width={cw} height={chh} rx="10" fill="#0C7489" stroke="#119DA4" strokeWidth="2" />
            <text x={cx + cw / 2} y={cy + 28} textAnchor="middle" fill="#f8fafc" fontSize="17" fontWeight="700" style={mono}>ESP32-S3</text>
            <rect x={cx + 14} y={cy + 44} width={70} height={58} rx="6" fill="#13505B" stroke="#119DA4" />
            <text x={cx + 49} y={cy + 70} textAnchor="middle" fill="#e2e8f0" fontSize="12" style={mono}>core 0</text>
            <text x={cx + 49} y={cy + 86} textAnchor="middle" fill="#94a3b8" fontSize="10" style={mono}>tasks</text>
            <rect x={cx + 96} y={cy + 44} width={70} height={58} rx="6" fill="#13505B" stroke="#119DA4" />
            <text x={cx + 131} y={cy + 70} textAnchor="middle" fill="#e2e8f0" fontSize="12" style={mono}>core 1</text>
            <text x={cx + 131} y={cy + 86} textAnchor="middle" fill="#94a3b8" fontSize="10" style={mono}>tasks</text>

            {/* inputs (left) */}
            <Block x={30} y={110} w={150} h={58} title="Ultrasonic" sub="distance sensing" />
            <Arrow x1={180} y1={139} x2={cx - 3} y2={cy + 30} id="ss-arrow" />
            <Block x={30} y={292} w={150} h={58} title="Servo" sub="360° scanning" />
            <Arrow x1={cx} y1={cy + 90} x2={183} y2={321} id="ss-arrow" />

            {/* camera + ML (right) */}
            <Block x={460} y={110} w={150} h={58} title="ESP32-CAM" sub="on-device ML" accent />
            <Arrow x1={cx + cw} y1={cy + 30} x2={457} y2={139} id="ss-arrow" both />

            {/* outputs (right) */}
            <Block x={460} y={292} w={150} h={58} title="Alarm / Laser" sub="real-time control" />
            <Arrow x1={cx + cw} y1={cy + 90} x2={457} y2={321} id="ss-arrow" />

            {/* wifi (bottom) */}
            <Block x={245} y={360} w={150} h={50} title="Wi-Fi" />
            <Arrow x1={cx + cw / 2} y1={cy + chh} x2={cx + cw / 2} y2={357} id="ss-arrow" both />

            <text x="320" y="452" textAnchor="middle" fill="#fbbf24" fontSize="14" style={mono}>multithreaded C/C++ firmware · object detection + classification</text>
        </svg>
    );
}
