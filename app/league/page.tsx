
import { Suspense } from "react";
import TeamsList from "./teams-list";
import CreateMatchForm from "./create-match-form";

export const metadata = {
  title: "Premier League | MatchPoint",
};

export default function LeaguePage() {
  return (
    <main>
      <h1>Premier League</h1>
      <p>League standings and participating teams.</p>

      <h2>Standings</h2>

      <Suspense fallback={<p>Loading league standings...</p>}>
        <TeamsList />
      </Suspense>

      <CreateMatchForm />
    </main>
  );
}
