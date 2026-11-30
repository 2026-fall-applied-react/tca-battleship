import { useEffect, useMemo, useState } from "react";
import { WinCelebration } from "../components/WinCelebration";
import { useNavigate } from "react-router";
import { BattleshipGrid, GridLegend } from "../components/BattleshipGrid";
import { FleetTracker } from "../components/FleetTracker";
import { ShotHistory } from "../components/ShotHistory";
import { computeHeatmap } from "../heatmap";
import { FLEET } from "../GameResults";
import type { FleetStatus, Grid, ShipId, ShotLogEntry } from "../GameResults";

type PlayProps = {
    currentPlayers: string[];
    grid: Grid;
    fleetStatus: FleetStatus;
    shotLog: ShotLogEntry[];
    onCellClick: (row: number, col: number) => void;
    onToggleSunk: (id: ShipId) => void;
    onFinishGame: (winner: string) => void;
    setTitle: (t: string) => void;
};

export const Play: React.FC<PlayProps> = ({
    currentPlayers,
    grid,
    fleetStatus,
    shotLog,
    onCellClick,
    onToggleSunk,
    onFinishGame,
    setTitle,
}) => {

    //
    // react hooks...
    //
    useEffect(
        () => setTitle("Play"),
        [setTitle],
    );

    const nav = useNavigate();

    // pendingWinner: a winner button was pressed and we're asking "are you sure?"
    // celebratingWinner: they said yes, so the celebration is showing
    const [pendingWinner, setPendingWinner] = useState<string | null>(null);
    const [celebratingWinner, setCelebratingWinner] = useState<string | null>(null);

    // Saving the game clears the current players, so we wait until the
    // celebration is over, then save and go home.
    useEffect(
        () => {
            if (celebratingWinner === null) {
                return;
            }
            const timer = setTimeout(
                () => {
                    onFinishGame(celebratingWinner);
                    nav('/');
                },
                4000,
            );
            return () => clearTimeout(timer);
        },
        [celebratingWinner, onFinishGame, nav],
    );

    //
    // calculated state...
    //

    const remainingShips = useMemo(
        () => FLEET.filter(
            x => fleetStatus[x.id] === 'afloat'
        ),
        [fleetStatus],
    );

    // The heatmap depends on two things: the grid (which squares are ruled
    // out) and the ships left (which lengths still count). useMemo only
    // recalculates when one of those two changes.
    const heatmap = useMemo(
        () => computeHeatmap(grid, remainingShips),
        [grid, remainingShips],
    );

    //
    // return jsx...
    //

    if (currentPlayers.length === 0) {
        return (
            <div className="flex flex-col">
                <p>No game in progress.</p>
                
                <button
                    className="btn btn-primary btn-lg mt-3 w-full lg:w-64"
                    onClick={
                        () => nav('/setup')
                    }
                >
                    Setup a Game
                </button>
            </div>
        );
    }

    return (
        <div
            className="flex flex-col"
        >
            <div className="flex items-center justify-between pb-3">
                <h2 className="text-xl font-bold text-primary font-serif">
                    {currentPlayers.join(" vs ")}
                </h2>
                <span className="badge badge-primary badge-lg">
                    {remainingShips.length} / {FLEET.length} afloat
                </span>
            </div>
            {/* one column on phones; board and side panel sit together on wide screens */}
            <div className="grid gap-6 lg:grid-cols-[auto_20rem] lg:items-start">
                <div className="w-full max-w-md mx-auto lg:mx-0">
                    <BattleshipGrid
                        grid={grid}
                        onCellClick={onCellClick}
                        heatmap={heatmap}
                    />
                    <GridLegend />
                </div>

                <div className="flex flex-col gap-4">
                    <FleetTracker
                        fleetStatus={fleetStatus}
                        onToggleSunk={onToggleSunk}
                    />
                    <ShotHistory
                        shotLog={shotLog}
                    />
                </div>
            </div>

            <p className="mt-6 mb-2 text-sm opacity-70">Game over? Pick the winner:</p>
            <div className="grid grid-cols-2 gap-3 lg:w-[28rem]">
                {
                    currentPlayers.map(
                        x => (
                            <button
                                key={x}
                                className="btn btn-primary btn-lg"
                                onClick={
                                    () => setPendingWinner(x)
                                }
                            >
                                🏆 {x}
                            </button>
                        )
                    )
                }
            </div>

            {/* daisyUI modal: "open" shows it. Cancel just clears pendingWinner. */}
            <dialog className={`modal ${pendingWinner !== null ? "modal-open" : ""}`}>
                <div className="modal-box">
                    <h3 className="font-serif text-2xl text-primary">
                        Confirm the winner
                    </h3>
                    <p className="py-4">
                        Did <b>{pendingWinner}</b> win? This ends the game and saves the result.
                    </p>
                    <div className="modal-action">
                        <button
                            className="btn"
                            onClick={() => setPendingWinner(null)}
                        >
                            Cancel
                        </button>
                        <button
                            className="btn btn-primary"
                            onClick={
                                () => {
                                    setCelebratingWinner(pendingWinner);
                                    setPendingWinner(null);
                                }
                            }
                        >
                            Yes, {pendingWinner} won
                        </button>
                    </div>
                </div>
            </dialog>

            {
                celebratingWinner !== null && (
                    <WinCelebration
                        winner={celebratingWinner}
                        onContinue={
                            () => {
                                onFinishGame(celebratingWinner);
                                nav('/');
                            }
                        }
                    />
                )
            }
        </div>
    );
};
