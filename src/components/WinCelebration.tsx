type WinCelebrationProps = {
    winner: string;
    onContinue: () => void;
};

const CONFETTI_COUNT = 40;
const CONFETTI_COLORS = ['#c8622a', '#5b97cf', '#e08a55', '#f0ede8', '#6fc08a'];

//
// A full-screen "winner!" overlay with falling confetti. The confetti pieces
// are plain spans animated by the .confetti rule in App.css; each one gets its
// own position, color, speed and delay from the numbers below.
//
export const WinCelebration: React.FC<WinCelebrationProps> = ({
    winner,
    onContinue,
}) => (
    <div
        role="alertdialog"
        aria-label={`${winner} wins`}
        className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-4 bg-base-100/90 text-center overflow-hidden"
    >
        {
            // Generate a collection of confetti elements using a range of positions, colors,
            // animation durations, and delays to create a dynamic and visually diverse falling effect.
            // Each confetti piece is styled individually with a unique left position (based on modulo),
            // color (cycling through the defined palette), animation duration (varying by index),
            // and animation delay (varying by index) to ensure a staggered, natural fall.
            Array.from(
                { length: CONFETTI_COUNT },
                (_, i) => (
                    <span
                        key={i}
                        className="confetti"
                        style={{
                            left: `${(i * 37) % 100}%`,
                            backgroundColor: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
                            animationDuration: `${2 + (i % 5) * 0.5}s`,
                            animationDelay: `${(i % 8) * 0.15}s`,
                        }}
                    />
                )
            )
        }
        <div className="trophy-pop text-8xl" aria-hidden="true">🏆</div>
        <p className="text-sm uppercase tracking-[0.3em] opacity-70">Victory</p>
        <h2 className="font-serif text-5xl text-primary px-4 wrap-break-word">{winner}</h2>
        <p className="opacity-70">Fleet sunk. Well played!</p>
        <button className="btn btn-primary btn-lg mt-2" onClick={onContinue}>
            Continue
        </button>
    </div>
);
