// A battleship silhouette sailing on waves. It is plain SVG, colored with
// currentColor (the ship) and var(--water) (the waves) so it follows the theme.
export const ShipLogo: React.FC<{ className?: string }> = ({ className }) => (
    <svg
        className={className}
        viewBox="0 0 120 44"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Battleship"
    >
        {/* mast, bridge and funnel */}
        <path d="M58 0v6" stroke="currentColor" strokeWidth="1.5" />
        <rect x="54" y="6" width="9" height="6" fill="currentColor" />
        <rect x="42" y="12" width="30" height="5" fill="currentColor" />
        <rect x="48" y="8" width="4" height="4" fill="currentColor" />

        {/* gun turrets and barrels (bow is on the right) */}
        <rect x="80" y="14" width="13" height="5" fill="currentColor" />
        <path d="M93 16h14" stroke="currentColor" strokeWidth="2" />
        <rect x="24" y="14" width="13" height="5" fill="currentColor" />
        <path d="M24 16H11" stroke="currentColor" strokeWidth="2" />

        {/* hull */}
        <path
            d="M4 19h110l-10 15q-1 2-3 2H19q-2 0-3-2z"
            fill="currentColor"
        />

        {/* waves */}
        <path
            d="M0 39q7-5 14 0t14 0t14 0t14 0t14 0t14 0t14 0t14 0t14 0"
            fill="none"
            stroke="var(--water)"
            strokeWidth="2.5"
            strokeLinecap="round"
        />
        <path
            d="M7 43q7-4 14 0t14 0t14 0t14 0t14 0t14 0t14 0t14 0"
            fill="none"
            stroke="var(--water)"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.5"
        />
    </svg>
);
