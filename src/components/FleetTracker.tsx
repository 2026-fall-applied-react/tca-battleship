import { FLEET } from '../GameResults';
import type { FleetStatus, ShipId } from '../GameResults';

type FleetTrackerProps = {
    fleetStatus: FleetStatus;
    onToggleSunk: (id: ShipId) => void;
};

//
// A checklist of the opponent's ships. Press a ship's button when you sink
// it (or to undo). It only reports the press; Play and App decide what it
// means.
//
export const FleetTracker: React.FC<FleetTrackerProps> = ({
    fleetStatus,
    onToggleSunk,
}) => (
    <div className="w-full">
        <h2 className="text-xl font-bold text-primary font-serif pb-2">
            Fleet
            <span className="text-sm font-sans font-normal opacity-70 ml-2">tap a ship when you sink it</span>
        </h2>
        {/* each ship is one button; a row of squares shows its length */}
        <div className="grid grid-cols-1 min-[420px]:grid-cols-2 gap-2">
            {
                FLEET.map(
                    ship => {
                        const isSunk = fleetStatus[ship.id] === 'sunk';

                        return (
                            <button
                                key={ship.id}
                                type="button"
                                className={`btn h-auto min-h-12 justify-between py-2 ${isSunk ? 'btn-error' : ''}`}
                                aria-pressed={isSunk}
                                onClick={() => onToggleSunk(ship.id)}
                            >
                                <span className={isSunk ? 'line-through' : ''}>
                                    {ship.name}
                                </span>
                                <span className="flex gap-0.5" aria-label={`${ship.size} squares`}>
                                    {
                                        Array.from({ length: ship.size }, (_, i) => (
                                            <span
                                                key={i}
                                                className={`w-2.5 h-2.5 rounded-sm ${isSunk ? 'bg-error-content' : 'bg-primary'}`}
                                            />
                                        ))
                                    }
                                </span>
                            </button>
                        );
                    }
                )
            }
        </div>
    </div>
);
