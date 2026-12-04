const make = (id, name, description, colors) => ({
  id,
  name,
  description,
  colors: colors.map(([slug, label, a, b]) => ({
    name: label,
    swatch: [a, b],
    image: `/shoes/${id}-${slug}.webp`,
  })),
});

export const products = [
  make("daily", "Daily", "A knit sneaker for every day.", [
    ["sky", "Chalk / Sky", "#eee9df", "#a9c6e8"],
    ["red", "Chalk / Red", "#eee9df", "#f0462d"],
    ["green", "Sage / Moss", "#eee9df", "#4e6141"],
    ["blue", "Ink / Lilac", "#242a3c", "#c8bee0"],
  ]),
  make("tempo", "Tempo", "A light runner for fast days.", [
    ["yellow", "lime", "#c2c92e", "#f4f4f4"],
    ["silver", "Silver / Cobalt", "#c9cdd2", "#2448c8"],
    

]),
  make("ridge", "Ridge", "A grippy shoe for rough paths.", [["sand", "Olive / Sand", "#5d6440", "#cdbb95"]]),
  make("court", "Court 78", "A classic leather court shoe.", [
    ["cream", "Cream / Forest", "#efe7d6", "#2f6b45"],
    ["black", "Black / Chalk", "#1b1c1e", "#efede8"],

]),
  make("float", "Float", "A soft, cushioned slip-on.", [["sand", "Sky", "#7eaee3", "#1f2a44"]]),
];