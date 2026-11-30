import { useEffect } from "react";
import { Link, useParams } from "react-router";
import { getPlayerStreaks, type GameResult, type LeaderboardEntry } from "../GameResults";

type PlayerDetailProps = {
    leaderboard: LeaderboardEntry[];
    gameResults: GameResult[];
    setTitle: (t: string) => void;
};

//
// One player's record. The route is "/player/:name", and useParams() hands
// back whatever was in the URL where ":name" is.
//
export const PlayerDetail: React.FC<PlayerDetailProps> = ({
    leaderboard,
    gameResults,
    setTitle,
}) => {

    //
    // react hooks...
    //
    const { name } = useParams();

    useEffect(
        () => setTitle(name ?? "Player"),
        [name, setTitle],
    );

    //
    // calculated or derived state...
    //
    const entry = leaderboard.find(
        x => x.player === name
    );

    const streaks = getPlayerStreaks(gameResults, name ?? "");

    // newest 5 results, newest first
    const form = streaks.results.slice(-5).reverse();

    //
    // return jsx...
    //
    return (
        <div className="max-w-md mx-auto mt-6">
            {
                entry === undefined
                    ? <p>No games on record for "{name}".</p>
                    : (
                        <div className="stats stats-vertical sm:stats-horizontal w-full bg-base-200">
                            <div className="stat">
                                <div className="stat-title">Wins</div>
                                <div className="stat-value text-success">{entry.wins}</div>
                            </div>
                            <div className="stat">
                                <div className="stat-title">Losses</div>
                                <div className="stat-value text-error">{entry.losses}</div>
                            </div>
                            <div className="stat">
                                <div className="stat-title">Win average</div>
                                <div className="stat-value text-primary">{entry.avg.toFixed(3)}</div>
                            </div>
                        </div>
                    )
            }
            {
                entry !== undefined && (
                    <>
                        <div className="stats stats-vertical sm:stats-horizontal w-full bg-base-200 mt-3">
                            <div className="stat">
                                <div className="stat-title">Current streak</div>
                                <div className={`stat-value ${streaks.currentIsWin ? "text-success" : "text-error"}`}>
                                    {streaks.currentCount}{streaks.currentIsWin ? "W" : "L"}
                                    {streaks.currentIsWin && streaks.currentCount >= 3 && " 🔥"}
                                </div>
                            </div>
                            <div className="stat">
                                <div className="stat-title">Best win streak</div>
                                <div className="stat-value">{streaks.bestWinStreak}</div>
                            </div>
                        </div>
                        <div className="mt-3 flex items-center gap-2">
                            <span className="opacity-70">Last {form.length}:</span>
                            {
                                form.map(
                                    (won, i) => (
                                        <span
                                            key={i}
                                            className={`badge badge-lg ${won ? "badge-success" : "badge-error"}`}
                                        >
                                            {won ? "W" : "L"}
                                        </span>
                                    )
                                )
                            }
                        </div>
                    </>
                )
            }
            <Link className="btn mt-6" to="/">Back to Home</Link>
        </div>
    );
};
