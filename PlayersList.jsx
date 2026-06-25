import PlayersCard from "./PlayersCard";
const players = [
  { 
    name: "Michael Olise",
    team: "Bayern Munich",
    nationality: "French",
    jerseyNumber: 11,
    age:24,
    image: "https://b.fssta.com/uploads/application/soccer/headshots/69191.png"

  },

  {
    name: "Erling Haaland",
    team: "Manchester City",
    nationality: "Norwegian",
    jerseyNumber: 9,
    age:25,
    image: "https://cdn-img.staticzz.com/img/planteis/new/14/51/8721451_erling_haaland_20240423114424.png"
  },

   {
    name: "Kylian Mbappé",
    team: "Real Madrid",
    nationality: "French",
    jerseyNumber: 10,
    age:27,
    image: "https://b.fssta.com/uploads/application/soccer/headshots/40670.vresize.350.350.medium.3.png"
  },

    {
    name: "Lionel Messi",
    team: "Inter Mianmi",
    nationality: "Argentine",
    jerseyNumber: 10,
    age:39,
    image: "https://cdn-img.staticzz.com/img/planteis/new/00/91/5040091_lionel_messi_20260223022434.png"
  },
  
]

const PlayersList = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mt-4">{players.map((player, index) => (
      <PlayersCard 
      key={index}
      name={player.name}
      team={player.team}
      nationality={player.nationality}
      jerseyNumber={player.jerseyNumber}
      age={player.age}
      image={player.image}

      />
    ))}</div>
  )
}

export default PlayersList