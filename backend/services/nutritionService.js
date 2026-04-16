const generateStats = (foods) => {
  const stats = {
    protein: 0,
    carbs: 0,
    fat: 0,
    drink: 0
  };

  foods.forEach(f => {
    stats[f.category]++;
  });

  return stats;
};

const generateRecommendations = (stats) => {
  const recs = [];

  if (stats.carbs > 5) recs.push("Reduce carbohidratos");
  if (stats.protein === 0) recs.push("Aumenta proteínas");
  if (stats.fat > 3) recs.push("Reduce grasas");

  if (recs.length === 0) recs.push("Buen balance");

  return recs;
};

module.exports = { generateStats, generateRecommendations };
