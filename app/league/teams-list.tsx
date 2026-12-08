
import Link from "next/link";
import { getTeams } from "@/lib/data-access";

export default async function TeamsList() {
  const teams = await getTeams();

  return (
    <table>
      <thead>
        <tr>
          <th>Team</th>
          <th>Played</th>
          <th>Won</th>
          <th>Drawn</th>
          <th>Lost</th>
          <th>Points</th>
        </tr>
      </thead>
      <tbody>
        {[...teams]
          .sort((a, b) => b.points - a.points)
          .map((team) => (
            <tr key={team.id}>
              <td>
                <Link href={`/teams/${team.slug}`}>{team.name}</Link>
              </td>
              <td>{team.played}</td>
              <td>{team.won}</td>
              <td>{team.drawn}</td>
              <td>{team.lost}</td>
              <td>{team.points}</td>
            </tr>
          ))}
      </tbody>
    </table>
  );
}
