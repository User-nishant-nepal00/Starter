const categories = {
  beef: ["burger", "steak", "beef"],
  chicken: ["chicken", "wings"],
  car: ["fuel", "petrol", "gasoline", "diesel"],
  bus: ["bus", "ticket", "public transport"],
  flight: ["flight", "airfare", "air ticket"]
};

const co2Data = {
  beef: 0.9,
  chicken: 0.3,
  car: 0.27,
  bus: 0.10,
  flight: 0.5
};

function classifyExpense(description = "", amount = 0) {
  const text = String(description || "").toLowerCase();
  for (const [category, keywords] of Object.entries(categories)) {
    if (keywords.some((kw) => text.includes(kw))) {
      const factor = co2Data[category] || 0;
      return { category, co2Emission: Number((amount * factor).toFixed(4)) };
    }
  }
  return { category: "other", co2Emission: 0 };
}

module.exports = { classifyExpense };
