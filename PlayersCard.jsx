const PlayersCard = ({ name, team, nationality, jerseyNumber, age, image}) => {
  return (
    <div className="bg-red-500 text-black rounded-md p-5 shadow drop-shadow-sm">
        <h2 className="text-2xl font-bold text-center">{name}</h2>
        <img src={image} 
        alt={image}
        className="w-full h-48 object-contain rounded-md mt-4" />
        <div className="flex items-center flex-col mt-4">
        <p className="text-lg font-semibold"> Team: {team}</p>
        <p className="text-lg font-semibold">Nationality: {nationality}</p>
        <p className="text-lg font-semibold">Jersey Number: {jerseyNumber}</p>
        <p className="text-lg font-semibold">Age: {age}</p>
        </div>
    </div>
  )
};

PlayersCard.defaultProps = {
  name: "Unknown Player",
  team: "No Team",
  nationality: "Unknown",
  jerseyNumber: 0,
  age: 18,
  image: "https://via.placeholder.com/300",
};

export default PlayersCard