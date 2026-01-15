import ClientWrapper from "./components/ClientWrapper";

async function getPokemonData() {
  try {
    // Fetch first 20 Pokémon for demo
    const promises = [];
    for (let i = 1; i <= 20; i++) {
      promises.push(
        fetch(`https://pokeapi.co/api/v2/pokemon/${i}`)
          .then(res => {
            if (!res.ok) throw new Error(`Failed to fetch Pokémon ${i}`);
            return res.json();
          })
          .catch(error => {
            console.error(`Error fetching Pokémon ${i}:`, error);
            return null;
          })
      );
    }
    
    const results = await Promise.all(promises);
    const pokemonData = results.filter(p => p !== null);
    
    return pokemonData;
  } catch (error) {
    console.error('Error fetching Pokémon data:', error);
    // Return sample data if API fails
    return [
      {
        id: 1,
        name: 'bulbasaur',
        types: [{ type: { name: 'grass' } }, { type: { name: 'poison' } }],
        sprites: { front_default: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/1.png' },
        stats: [
          { stat: { name: 'hp' }, base_stat: 45 },
          { stat: { name: 'attack' }, base_stat: 49 },
          { stat: { name: 'defense' }, base_stat: 49 },
          { stat: { name: 'special-attack' }, base_stat: 65 },
          { stat: { name: 'special-defense' }, base_stat: 65 },
          { stat: { name: 'speed' }, base_stat: 45 }
        ]
      },
      {
        id: 2,
        name: 'ivysaur',
        types: [{ type: { name: 'grass' } }, { type: { name: 'poison' } }],
        sprites: { front_default: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/2.png' },
        stats: [
          { stat: { name: 'hp' }, base_stat: 60 },
          { stat: { name: 'attack' }, base_stat: 62 },
          { stat: { name: 'defense' }, base_stat: 63 },
          { stat: { name: 'special-attack' }, base_stat: 80 },
          { stat: { name: 'special-defense' }, base_stat: 80 },
          { stat: { name: 'speed' }, base_stat: 60 }
        ]
      }
    ];
  }
}

export default async function HomePage() {
  const pokemonData = await getPokemonData();
  
  return (
    <div className="max-w-7xl mx-auto">
      <h1 className="text-4xl md:text-5xl font-bold mb-8 text-center text-amber-100">
        🌿 Pokémon Forest Explorer
      </h1>
      <p className="text-lg text-green-200 text-center mb-10 max-w-3xl mx-auto">
        Discover and explore your favorite Pokémon with interactive animations and stats
      </p>
      
      <ClientWrapper data={pokemonData} />
      
      {/* Add a subtle footer */}
      <div className="mt-12 pt-6 border-t border-amber-800/30 text-center text-amber-200/70 text-sm">
        <p>Showing {pokemonData.length} Pokémon</p>
      </div>
    </div>
  );
}