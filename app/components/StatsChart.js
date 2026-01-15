"use client";
import { useState, useEffect } from "react";

export default function StatsChart({ pokemon }) {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient || !pokemon.stats) return null;

  const stats = pokemon.stats || [];
  const maxStat = Math.max(...stats.map(s => s.base_stat), 100);

  return (
    <div className="p-4 bg-white/90 rounded-lg shadow-md mt-3">
      <h4 className="font-bold text-center mb-3 text-green-900">{pokemon.name} Stats</h4>
      <div className="space-y-2">
        {stats.map((stat, index) => (
          <div key={index} className="relative">
            <div className="flex justify-between text-sm mb-1">
              <span className="capitalize font-medium text-gray-700">
                {stat.stat.name.replace('-', ' ')}
              </span>
              <span className="font-bold text-green-800">{stat.base_stat}</span>
            </div>
            <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-green-500 to-green-700 rounded-full transition-all duration-500"
                style={{ 
                  width: `${(stat.base_stat / maxStat) * 100}%` 
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}