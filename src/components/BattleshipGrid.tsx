import { Fragment } from 'react';
import { GRID_SIZE, getCoordinateLabel,  } from '../gridLogic';
import type { CellState, Grid } from '../GameResults';

type BattleshipGridProps = {
    grid: Grid;
    onCellClick: (row: number, col: number) => void;
    heatmap: number[];
};

const cellColor: Record<CellState, string> = {
    empty: 'bg-[color-mix(in_oklab,var(--water)_10%,var(--color-base-100))]', 
    hit: 'bg-error text-error-content',
    miss: 'bg-white text-slate-600',   // was 'bg-info/40'
    sunk: 'bg-neutral text-neutral-content',
};

const cellSymbol: Record<CellState, string> = {
    empty: '',
    hit: 'X',
    miss: '•',
    sunk: '■',
};

const legendItems: { state: CellState; label: string }[] = [
    { state: 'empty', label: 'Not fired at' },
    { state: 'hit', label: 'Hit' },
    { state: 'miss', label: 'Miss' },
    { state: 'sunk', label: 'Sunk' },
];

export const GridLegend: React.FC = () => (
    <div
        role="group"
        aria-label="Grid legend"
        className="flex flex-wrap gap-x-4 gap-y-1 mt-3 text-sm"
    >
        {
            legendItems.map(
                x => (
                    <div
                        key={x.state}
                        className="flex items-center gap-2"
                    >
                        <span
                            aria-hidden="true"
                            className={`w-5 h-5 flex items-center justify-center rounded-sm border border-base-300 
                                ${cellColor[x.state]}`}
                        >
                            {cellSymbol[x.state]}
                        </span>
                        {x.label}
                    </div>
                )
            )
        }

        <div className="flex items-center gap-2">
            <span
                aria-hidden="true"
                className="w-10 h-5 rounded-sm border border-base-300"
                //I'm not sure if this is the best way to do a gradient in daisyUI, but it works and it's not too bad.
                style={{
                    backgroundImage: 'linear-gradient(to right, color-mix(in oklab, var(--water) 10%, var(--color-base-100)), color-mix(in oklab, var(--water) 70%, var(--color-base-100)))',
                }}
            />
            Deeper blue = likelier
        </div>
    </div>
);


export const BattleshipGrid: React.FC<BattleshipGridProps> = ({
    grid,
    onCellClick,
    heatmap,
}) => {

    // empty squares are shaded by how hot they are, compared to the
    // hottest square on the board
    const maxHeat = Math.max(...heatmap);

    return (
        // One extra column and row hold the labels (1-10 across the top, A-J
        // down the side). The 10 board columns share the width equally, and
        // aspect-square makes each cell fill its column, so the board scales
        // to the screen instead of using a fixed size.
        <div className="grid grid-cols-[1.25rem_repeat(10,1fr)] gap-0.5 sm:gap-1 w-full max-w-md aura aura-xs text-green-600 select-none">
            <span />
            {
                Array.from({ length: GRID_SIZE }, (_, c) => (
                    <span key={c} className="text-center text-sm font-bold text-base-content">{c + 1}</span>
                ))
            }
            {
                grid.map(
                    (cell, index) => {
                        const row = Math.floor(index / GRID_SIZE);
                        const col = index % GRID_SIZE;
                        const bluePercent = maxHeat > 0 && heatmap[index] > 0
                            ? 10 + Math.round(heatmap[index] / maxHeat * 80)
                            : 10;

                        return (
                            <Fragment key={index}>
                                {
                                    col === 0 && (
                                        <span className="flex items-center justify-center text-sm font-bold text-base-content">
                                            {String.fromCharCode(65 + row)}
                                        </span>
                                    )
                                }
                                <button
                                    type="button"
                                    aria-label={`${getCoordinateLabel(row, col)}, ${cell}`}
                                    className={`aspect-square rounded-sm border border-base-300 cursor-pointer text-sm sm:text-base active:scale-90 transition-transform ${cellColor[cell]}`}
                                    style={
                                        cell === 'empty'
                                            ? { backgroundColor: `color-mix(in oklab, var(--water) ${bluePercent}%, var(--color-base-100))` }

                                            : undefined
                                    }
                                    onClick={() => onCellClick(row, col)}
                                >
                                    {cellSymbol[cell]}
                                </button>
                            </Fragment>
                        );
                    }
                )
            }
        </div>
    );
};
