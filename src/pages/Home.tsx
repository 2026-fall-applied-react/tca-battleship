import { useEffect } from "react";
import { Link, useNavigate } from "react-router";
import type { GameResult, GeneralFacts, LeaderboardEntry } from "../GameResults";

export const APP_TITLE = "Battleship Companion";

// shown instead of a number for the top three leaderboard spots
const medals = ["🥇", "🥈", "🥉"];

type HomeProps = {
    leaderboard: LeaderboardEntry[];
    generalFacts: GeneralFacts;
    gameResults: GameResult[];
    setTitle: (t: string) => void;
};

export const Home: React.FC<HomeProps> = ({
    leaderboard: lb,
    generalFacts,
    gameResults,
    setTitle,
}) => {

    //
    // react hooks...
    //
    useEffect(
        () => setTitle(APP_TITLE),
        [setTitle],
    );

    const nav = useNavigate();

    //
    // calculated or derived state...
    //

    // newest 5 games, newest first (.slice() copies so .reverse() can't
    // touch the real list)
    const recentGames = gameResults.slice().reverse().slice(0, 5);

    //
    // return jsx...
    //
    return (
        <div className="-mx-3 -mb-3">
            <button
                className="btn btn-primary btn-lg mb-3 mx-3 w-[calc(100%-1.5rem)] lg:w-64"
                onClick={
                    () => nav('/setup')
                }
            >
                Setup a Game
            </button>

            <section className="border-t-2 border-primary/40 py-3">
                <h2 className="text-xl font-bold text-primary font-serif px-3 pb-2">
                    General
                </h2>
                {/* daisyUI "stats": a row of cards that stacks on small screens */}
                <div className="stats stats-vertical sm:stats-horizontal w-full bg-base-200">
                    <div className="stat">
                        <div className="stat-title">Total games</div>
                        <div className="stat-value text-primary">{generalFacts.totalGames}</div>
                    </div>
                    <div className="stat">
                        <div className="stat-title">Shortest game</div>
                        <div className="stat-value text-2xl">{generalFacts.shortestGame}</div>
                    </div>
                    <div className="stat">
                        <div className="stat-title">Longest game</div>
                        <div className="stat-value text-2xl">{generalFacts.longestGame}</div>
                    </div>
                    <div className="stat">
                        <div className="stat-title">Last played</div>
                        <div className="stat-value text-2xl">{generalFacts.lastPlayed}</div>
                    </div>
                </div>            </section>

            <section className="border-t-2 border-primary/40 py-3">
                <h2 className="text-xl font-bold text-primary font-serif px-3 pb-2">
                    Leaderboard
                </h2>
                {
                    lb.length === 0
                        ? (
                            <p className="px-3 pb-2">
                                Play your first game to start the leaderboard.
                            </p>
                        )
                        : (
                            <div className="overflow-x-auto">
                                <table className="table table-zebra">
                                    <thead>
                                        <tr>
                                            <th>#</th>
                                            <th>W</th>
                                            <th>L</th>
                                            <th>AVG</th>
                                            <th>PLAYER</th>
                                        </tr>
                                    </thead>
                                    {/* // One player's record. The route is "/player/:name" */}
                                    <tbody>
                                        {
                                            lb.map(
                                                (x, i) => (
                                                    <tr key={x.player}>
                                                        <td>{medals[i] ?? i + 1}</td>
                                                        <td>{x.wins}</td>
                                                        <td>{x.losses}</td>
                                                        <td>{x.avg.toFixed(3)}</td>
                                                        
                                                        <td>
                                                            <Link
                                                                className="link link-primary"
                                                                to={`/player/${encodeURIComponent(x.player)}`}
                                                            >
                                                                {x.player}
                                                            </Link>
                                                        </td>
                                                    </tr>
                                                )
                                            )
                                        }
                                    </tbody>
                                </table>
                            </div>
                        )
                }
            </section>
            <section className="border-t-2 border-primary/40 py-3">
                <h2 className="text-xl font-bold text-primary font-serif px-3 pb-2">
                    Recent Games
                </h2>
                {
                    recentGames.length === 0
                        ? (
                            <p className="px-3 pb-2">
                                Finished games will show up here.
                            </p>
                        )
                        : (
                            <div className="overflow-x-auto">
                                <table className="table table-zebra">
                                    <thead>
                                        <tr>
                                            <th>DATE</th>
                                            <th>WINNER</th>
                                            <th>PLAYERS</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {
                                            recentGames.map(
                                                x => (
                                                    <tr key={x.end}>
                                                        <td>{new Date(x.end).toLocaleDateString()}</td>
                                                        <td>{x.winner}</td>
                                                        <td>{x.players.join(" vs ")}</td>
                                                    </tr>
                                                )
                                            )
                                        }
                                    </tbody>
                                </table>
                            </div>
                        )
                }
            </section>

            <section className="border-t-2 border-primary/40 py-3">
                <h2 className="text-xl font-bold text-primary font-serif px-3 pb-2">
                    How to use
                </h2>
                {/* daisyUI "collapse": click a title to open it. The radio inputs
                    sharing a name make it an accordion (one open at a time). */}
                <div className="collapse collapse-arrow bg-base-200 rounded-none">
                    <input type="radio" name="help" defaultChecked />
                    <div className="collapse-title font-bold">Starting a game</div>
                    <div className="collapse-content">
                        <p>
                            Open <b>Setup</b>, add or tick two players, then press the
                            Play button. Names are remembered for next time.
                        </p>
                    </div>
                </div>
                <div className="collapse collapse-arrow bg-base-200 rounded-none">
                    <input type="radio" name="help" />
                    <div className="collapse-title font-bold">Playing</div>
                    <div className="collapse-content">
                        <p>
                            This app tracks your shots in the real board game. Tap a
                            square on the grid to cycle it through hit, miss and sunk.
                            Use the fleet tracker to mark enemy ships sunk, and the
                            heatmap hints at the best squares to try next. When the game
                            ends, press the winner's button.
                        </p>
                    </div>
                </div>
                <div className="collapse collapse-arrow bg-base-200 rounded-none">
                    <input type="radio" name="help" />
                    <div className="collapse-title font-bold">Stats and streaks</div>
                    <div className="collapse-content">
                        <p>
                            Finished games feed the leaderboard. Tap a player's name to see
                            their record, current streak (W = wins in a row, L = losses in
                            a row), best win streak and last five results.
                        </p>
                    </div>
                </div>
            </section>
        </div>
    );
};
