
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import type { Team } from "@/lib/data";

export default function CreateMatchForm() {
  const router = useRouter();

  const [teams, setTeams] = useState<Team[]>([]);
  const [homeTeamId, setHomeTeamId] = useState("");
  const [awayTeamId, setAwayTeamId] = useState("");
  const [date, setDate] = useState("2027-02-15");
  const [homeScore, setHomeScore] = useState("0");
  const [awayScore, setAwayScore] = useState("0");

  const [loadingTeams, setLoadingTeams] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    async function fetchTeams() {
      try {
        const response = await fetch("/api/teams");

        if (!response.ok) {
          throw new Error("Failed to load teams.");
        }

        const data: Team[] = await response.json();
        setTeams(data);

        if (data.length >= 2) {
          setHomeTeamId(String(data[0].id));
          setAwayTeamId(String(data[1].id));
        }
      } catch {
        setError("Could not load teams. Please refresh the page.");
      } finally {
        setLoadingTeams(false);
      }
    }

    fetchTeams();
  }, []);

  async function handleSubmit(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    setError("");
    setMessage("");
    setSubmitting(true);

    try {
      const response = await fetch("/api/matches", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          homeTeamId: Number(homeTeamId),
          awayTeamId: Number(awayTeamId),
          date,
          homeScore: Number(homeScore),
          awayScore: Number(awayScore),
          status: "scheduled",
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to create match.");
      }

      setMessage(`Match created successfully: ${data.id}`);
      router.refresh();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="create-match-section">
      <div className="section-heading">
        <span className="detail-label">League management</span>
        <h2>Create a match</h2>
        <p>Schedule a new fixture between two participating teams.</p>
      </div>

      {loadingTeams ? (
        <div className="panel">
          <p>Loading available teams...</p>
        </div>
      ) : teams.length < 2 ? (
        <div className="panel">
          <p>At least two teams are required to create a match.</p>
        </div>
      ) : (
        <form className="match-form" onSubmit={handleSubmit}>
          <div className="form-team-grid">
            <div>
              <label htmlFor="homeTeam">Home team</label>
              <select
                id="homeTeam"
                value={homeTeamId}
                onChange={(event) => setHomeTeamId(event.target.value)}
                required
              >
                {teams.map((team) => (
                  <option key={team.id} value={team.id}>
                    {team.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="awayTeam">Away team</label>
              <select
                id="awayTeam"
                value={awayTeamId}
                onChange={(event) => setAwayTeamId(event.target.value)}
                required
              >
                {teams.map((team) => (
                  <option key={team.id} value={team.id}>
                    {team.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="date">Match date</label>
            <input
              id="date"
              type="date"
              value={date}
              onChange={(event) => setDate(event.target.value)}
              required
            />
          </div>

          <div className="form-team-grid">
            <div>
              <label htmlFor="homeScore">Home score</label>
              <input
                id="homeScore"
                type="number"
                min="0"
                value={homeScore}
                onChange={(event) => setHomeScore(event.target.value)}
                required
              />
            </div>

            <div>
              <label htmlFor="awayScore">Away score</label>
              <input
                id="awayScore"
                type="number"
                min="0"
                value={awayScore}
                onChange={(event) => setAwayScore(event.target.value)}
                required
              />
            </div>
          </div>

          <button type="submit" disabled={submitting}>
            {submitting ? "Creating match..." : "Create match"}
          </button>

          {error && <p className="form-error" role="alert">{error}</p>}
          {message && <p className="form-success" role="status">{message}</p>}
        </form>
      )}
    </div>
  );
}
