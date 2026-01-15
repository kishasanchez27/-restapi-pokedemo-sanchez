export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto bg-amber-50/95 rounded-xl shadow-xl p-8 border-4 border-amber-900">
      <h1 className="text-4xl font-bold mb-6 text-green-900">About This Project</h1>

      <p className="mb-4 text-lg text-gray-800">
        This website was created as a performance task for the Web Programming course. Its main goal
        is to demonstrate how to fetch and render API data using <span className="font-semibold">Next.js App Router</span> with Tailwind CSS.
      </p>

      <h2 className="text-2xl font-semibold mt-6 mb-3 text-green-800">Pokémon Overview</h2>
      <p className="mb-4 text-lg text-gray-800">
        Pokémon (short for Pocket Monsters) is a popular game franchise developed by Nintendo. It
        features fictional creatures that players can collect, train, and battle. Since its debut in
        1996, Pokémon has expanded into trading cards, animation, and media worldwide.
      </p>

      <h2 className="text-2xl font-semibold mt-6 mb-3 text-green-800">API Source</h2>
      <p className="mb-4 text-lg text-gray-800">
        All Pokémon information comes from:{' '}
        <a
          href="https://pokeapi.co/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-green-700 underline hover:text-green-900 font-semibold"
        >
          https://pokeapi.co/
        </a>
      </p>

      <h2 className="text-2xl font-semibold mt-6 mb-3 text-green-800">Important Note</h2>
      <p className="mb-4 text-lg text-gray-800">
        This website is intended solely for educational demonstration. No commercial usage is
        intended, and all Pokémon data & assets belong to their respective copyright owners.
      </p>

      <p className="text-sm text-gray-600 mt-8 text-center">
        © {new Date().getFullYear()} Web Programming — Demo Application
      </p>
    </div>
  );
}