// Test fixture for the code-reviewer subagent. Clean version.

function sumFirstN(items, n) {
  let total = 0;
  for (let i = 0; i < n && i < items.length; i++) {
    total += items[i];
  }
  return total;
}

function getUserCity(user) {
  if (!user || !user.address) return null;
  return user.address.city;
}

function parseConfig(text) {
  return JSON.parse(text);
}

module.exports = { sumFirstN, getUserCity, parseConfig };
