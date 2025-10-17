// pages/teams/[slug].jsx
import TeamTabs from "../../components/Teamtabs";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { getImageUrl } from "../../../lib/cloudinary"; 

const getTeamNameFromSlug = (slug) =>
  slug
    .split("-")
    .map((s) => s.charAt(0).toUpperCase() + s.slice(1))
    .join(" ");

const fetchPlayersByTeam = async (teamName) => {
  const res = await fetch(
    `http://127.0.0.1:8000/api/players?team=${encodeURIComponent(teamName)}`,
    {
      headers: {
        Accept: "application/json",
      },
    }
  );
  const json = await res.json();
  return json.data || [];
};

export default function TeamPage() {
  const router = useRouter();
  const { slug } = router.query;

  const [players, setPlayers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!slug) return;

    const teamName = getTeamNameFromSlug(slug);
    setLoading(true);

    fetchPlayersByTeam(teamName).then((data) => {
      setPlayers(data);
      setLoading(false);
    });
  }, [slug]);

  const teamName = slug ? getTeamNameFromSlug(slug) : "";

  return (
    <div>
      <TeamTabs />

      <div className="px-4">
        <h2 className="text-xl font-bold mb-4">{teamName}</h2>

        {loading ? (
          <p className="text-gray-500">Loading players...</p>
        ) : players.length === 0 ? (
          <p className="text-gray-500">No players found for this team.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {players.map((player) => (
              <div
                key={player.id || player.Name}
                className="border rounded-lg p-4 shadow hover:shadow-lg transition"
              >
                <h3 className="text-lg font-semibold">{player.Name}</h3>
                <p className="text-sm text-gray-600">
                  {player.Position} | Age: {player.Age}
                </p>
                {player.imageUrl && (
                  <img 
                      src={getImageUrl(player.imageUrl, 'medium')} 
                      alt={`${submission.Name}'s image`} 
                      loading="lazy" 
                    />
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
