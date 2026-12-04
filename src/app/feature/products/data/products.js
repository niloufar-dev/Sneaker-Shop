const views = ["side", "on-foot", "top", "heel", "sole"];

const imagesFor = (slug, color) =>
  views.map((view) => ({
    view,
    url: `/products/${slug}/${color}/${view}.avif`,
    alt: `${slug} ${color} - ${view}`,
  }));

export const products = [
  {
    id: 1,
    slug: "tempo",
    name: "TEMPO",
    category: "running",
    price: 148,
    currency: "USD",
    badge: "New",
    tags: ["Wide fit", "Road"],
    description:
      "A high-stack road trainer with a rockered sole, made for long easy miles.",
    sizes: [6, 7, 8, 9, 10, 11, 12, 13],
    defaultColor: "silver-cobalt",
    colors: [
      {
        id: "silver-cobalt",
        name: "Silver · Cobalt",
        hex: "#c9cbd1",
        images: imagesFor("tempo", "silver-cobalt"),
      },
      {
        id: "lime",
        name: "Lime",
        hex: "#d7ea3a",
        images: imagesFor("tempo", "lime"),
      }
    ],
    highlights: [
  { value: "Rocker", label: "foam sole" },
  { value: "6 to 8 mm", label: "drop" },
  { value: "800 km", label: "outsole life" },
],
    fit: "True to size with a snug heel. Between sizes, go up for long runs.",
    care: "Rinse off mud, hand wash with mild soap, air dry away from heat.",
    materials: [
      "Engineered mesh upper with padded tongue",
      "Supercritical foam midsole",
      "Rubber outsole on toe and heel",
      "Reflective heel tab",
    ],
    madeIn: "Elche, Spain",
    shipping: {
      sameDayCutoff: "1 pm PT",
      freeOver: 75,
      fee: 6,
      returnDays: 60,
    },
    
  },
  {
    id: 2,
    slug: "tempo-lite",
    name: "TEMPO LITE",
    category: "running",
    price: 148,
    currency: "USD",
    badge: "Best seller",
    tags: ["Road"],
    description:
      "A lighter Tempo with a thinner upper and a firmer foam, for 5K to half marathon days.",
    sizes: [6, 7, 8, 9, 10, 11, 12, 13],
    defaultColor: "coral",
    colors: [
      {
        id: "coral",
        name: "Coral",
        hex: "#f28c73",
        images: imagesFor("tempo-lite", "coral"),
      },
      {
        id: "mint",
        name: "Mint",
        hex: "#b9e2cc",
        images: imagesFor("tempo-lite", "mint"),
      },
    ],
    highlights: [
  { value: "Rocker", label: "foam sole" },
  { value: "6 to 8 mm", label: "drop" },
  { value: "800 km", label: "outsole life" },
],
    fit: "True to size. Between sizes, go up one for long runs.",
    care: "Rinse off mud, hand wash with mild soap, air dry away from heat.",
    materials: [
      "Road rubber on the toe and heel"
    ],
    madeIn: "Elche, Spain",
    shipping: {
      sameDayCutoff: "1 pm PT",
      freeOver: 75,
      fee: 6,
      returnDays: 60,
    },
  },
    {
    id: 3,
    slug: "tempo-max",
    name: "TEMPO MAX",
    category: "running",
    price: 168,
    currency: "USD",
    badge: "Best seller",
    tags: ['wide fit',"Road"],
    description:
      "A max-cushion trainer with a wide base and 45 mm of foam for recovery runs and long Sundays.",
    sizes: [6, 7, 8, 9, 10, 11, 12, 13],
    defaultColor: "black",
    colors: [
      {
        id: "black",
        name: "Black . Lime",
        hex: "#1c1d1f",
        images: imagesFor("tempo-max", "black"),
      },
      {
        id: "white",
        name: "White . Cobalt",
        hex: "#f4f3ef",
        images: imagesFor("tempo-max", "white"),
      },
    ],
    highlights: [
  { value: "Rocker", label: "foam sole" },
  { value: "6 to 8 mm", label: "drop" },
  { value: "800 km", label: "outsole life" },
],
    fit: "True to size. Between sizes, go up one for long runs.",
    care: "Rinse off mud, hand wash with mild soap, air dry away from heat.",
    materials: [
      "Road rubber on the toe and heel",
      "Also made on a wide last",
      "Made in Elche, Spain"

    ],
    madeIn: "Elche, Spain",
    shipping: {
      sameDayCutoff: "1 pm PT",
      freeOver: 75,
      fee: 6,
      returnDays: 60,
    },
  },
    {
    id: 4,
    slug: "stride",
    name: "STRIDE",
    category: "running",
    price: 128,
    currency: "USD",
    badge: "New",
    tags: ["Road"],
    description:
      "A dependable everyday running shoe with a balanced foam and a breathable mesh upper.",
    sizes: [6, 7, 8, 9, 10, 11, 12, 13],
    defaultColor: "blue",
    colors: [
      {
        id: "blue",
        name: "Blue . Lime",
        hex: "#3e6fb0",
        images: imagesFor("stride", "blue"),
      },
      {
        id: "grey",
        name: "Grey . Tomato",
        hex: "#9ea3a8",
        images: imagesFor("stride", "grey"),
      },
    ],
    highlights: [
  { value: "Rocker", label: "foam sole" },
  { value: "6 to 8 mm", label: "drop" },
  { value: "800 km", label: "outsole life" },
],
    fit: "True to size. Between sizes, go up one for long runs.",
    care: "Rinse off mud, hand wash with mild soap, air dry away from heat.",
    materials: [
      "Road rubber on the toe and heel",
      "Made in Elche, Spain"
    ],
    madeIn: "Elche, Spain",
    shipping: {
      sameDayCutoff: "1 pm PT",
      freeOver: 75,
      fee: 6,
      returnDays: 60,
    },
  },
    {
    id: 5,
    slug: "stride-wide",
    name: "Stride Wide",
    category: "running",
    price: 148,
    currency: "USD",
    badge: "Best seller",
    tags: ["Wide fit","Road"],
    description:
      "The same daily trainer built on a wider last with more room across the forefoot.",
    sizes: [6, 7, 8, 9, 10, 11, 12, 13],
    defaultColor: "navy",
    colors: [
      {
        id: "navy",
        name: "Navy",
        hex: "#22304d",
        images: imagesFor("stride-wide", "navy"),
      },
    ],
    highlights: [
  { value: "Rocker", label: "foam sole" },
  { value: "6 to 8 mm", label: "drop" },
  { value: "800 km", label: "outsole life" },
],
    fit: "True to size. Between sizes, go up one for long runs.",
    care: "Rinse off mud, hand wash with mild soap, air dry away from heat.",
    materials: [
      "Road rubber on the toe and heel",
      "Also made on a wide last",
      "Made in Elche, Spain"
    ],
    madeIn: "Elche, Spain",
    shipping: {
      sameDayCutoff: "1 pm PT",
      freeOver: 75,
      fee: 6,
      returnDays: 60,
    },
  },
    {
    id: 6,
    slug: "tempo-track",
    name: "TEMPO TRACK",
    category: "running",
    price: 148,
    currency: "USD",
    badge: "",
    tags: ["Racing","Road"],
    description:
      "A snappy track and tempo shoe with a carbon-infused plate and a sticky rubber forefoot.",
    sizes: [6, 7, 8, 9, 10, 11, 12, 13],
    defaultColor: "volt",
    colors: [
      {
        id: "volt",
        name: "Volt . Black",
        hex: "#ddeb3a",
        images: imagesFor("tempo-track", "volt"),
      }
    ],
    highlights: [
  { value: "Rocker", label: "foam sole" },
  { value: "6 to 8 mm", label: "drop" },
  { value: "800 km", label: "outsole life" },
],
    fit: "True to size. Between sizes, go up one for long runs.",
    care: "Rinse off mud, hand wash with mild soap, air dry away from heat.",
    materials: [
      "Road rubber on the toe and heel",
      "Plated foam for fast days",
      "Made in Elche, Spain"
    ],
    madeIn: "Elche, Spain",
    shipping: {
      sameDayCutoff: "1 pm PT",
      freeOver: 75,
      fee: 6,
      returnDays: 60,
    },
  },
    {
    id: 7,
    slug: "cadence",
    name: "CADENCE",
    category: "running",
    price: 188,
    currency: "USD",
    badge: "",
    tags: ["Racing","Road"],
    description:
      "A stability trainer with a firmer foam on the inside edge for runners whose arches drop late in a run.",
    sizes: [6, 7, 8, 9, 10, 11, 12, 13],
    defaultColor: "sky",
    colors: [
      {
        id: "sky",
        name: "Sky . Navy",
        hex: "#a9c6e6",
        images: imagesFor("cadence", "sky"),
      },
      {
        id: "plum",
        name: "Plum . Peach",
        hex: "#6a3e5a",
        images: imagesFor("cadence", "plum"),
      }
    ],
    highlights: [
  { value: "Rocker", label: "foam sole" },
  { value: "6 to 8 mm", label: "drop" },
  { value: "800 km", label: "outsole life" },
],
    fit: "True to size. Between sizes, go up one for long runs.",
    care: "Rinse off mud, hand wash with mild soap, air dry away from heat.",
    materials: [
      "Road rubber on the toe and heel",
      "Firmer foam on the inside edge",
      "Made in Elche, Spain"
    ],
    madeIn: "Elche, Spain",
    shipping: {
      sameDayCutoff: "1 pm PT",
      freeOver: 75,
      fee: 6,
      returnDays: 60,
    },
  },
    {
    id: 8,
    slug: "the-daily",
    name: "THE DAILY",
    category: "everyday",
    price: 118,
    currency: "USD",
    badge: "Best seller",
    tags: ["Wide fit","Knit"],
    description:
      "A knit sneaker on a wave-cut foam sole with a clear heel cushion, made in Elche.",
    sizes: [6, 7, 8, 9, 10, 11, 12, 13],
    defaultColor: "sky",
    colors: [
      {
        id: "sky",
        name: "Chalk . Sky",
        hex: "#eeebe4",
        images: imagesFor("the-daily", "sky"),
      },
      {
        id: "tomato",
        name: "Chalk . Tomato",
        hex: "#e4412d",
        images: imagesFor("the-daily", "tomato"),
      },
        {
        id: "lnk",
        name: "Lnk . Lilac",
        hex: "#242a3c",
        images: imagesFor("the-daily", "lnk"),
      }
      
    ],
    highlights: [
  { value: "Rocker", label: "foam sole" },
  { value: "6 to 8 mm", label: "drop" },
  { value: "800 km", label: "outsole life" },
],
    fit: "True to size. Between sizes, go up one for long runs.",
    care: "Rinse off mud, hand wash with mild soap, air dry away from heat.",
    materials: [
      "Road rubber on the toe and heel",
      "Plated foam for fast days",
      "Made in Elche, Spain"
    ],
    madeIn: "Elche, Spain",
    shipping: {
      sameDayCutoff: "1 pm PT",
      freeOver: 75,
      fee: 6,
      returnDays: 60,
    },
  },
    {
    id: 9,
    slug: "loop",
    name: "LOOP",
    category: "everyday",
    price: 118,
    currency: "USD",
    badge: "Best seller",
    tags: ["Easy on","Knit"],
    description:
      "A knit sneaker with a single bungee loop instead of laces, so you can step in without bending down.",
    sizes: [6, 7, 8, 9, 10, 11, 12, 13],
    defaultColor: "mist",
    colors: [
      {
        id: "mist",
        name: "Mist . Lilac",
        hex: "#dadde2",
        images: imagesFor("loop", "mist"),
      },
      {
        id: "moss",
        name: "Moss . Lime",
        hex: "#4e6141",
        images: imagesFor("loop", "moss"),
      }
    ],
    highlights: [
  { value: "Rocker", label: "foam sole" },
  { value: "6 to 8 mm", label: "drop" },
  { value: "800 km", label: "outsole life" },
],
    fit: "True to size. Between sizes, go up one for long runs.",
    care: "Rinse off mud, hand wash with mild soap, air dry away from heat.",
    materials: [
      "Road rubber on the toe and heel",
      "Plated foam for fast days",
      "Made in Elche, Spain"
    ],
    madeIn: "Elche, Spain",
    shipping: {
      sameDayCutoff: "1 pm PT",
      freeOver: 75,
      fee: 6,
      returnDays: 60,
    },
  },
    {
    id: 10,
    slug: "ridge",
    name: "RIDGE",
    category: "trail",
    price: 158,
    currency: "USD",
    badge: "",
    tags: [],
    description:
      "A caged trail shoe with a quick-pull lace and 5 mm lugs for dry, loose ground.",
    sizes: [6, 7, 8, 9, 10, 11, 12, 13],
    defaultColor: "olive",
    colors: [
      {
        id: "olive",
        name: "Olive . Sand",
        hex: "#5d6440",
        images: imagesFor("ridge", "olive"),
      }
    ],
    highlights: [
  { value: "Rocker", label: "foam sole" },
  { value: "6 to 8 mm", label: "drop" },
  { value: "800 km", label: "outsole life" },
],
    fit: "True to size. Between sizes, go up one for long runs.",
    care: "Rinse off mud, hand wash with mild soap, air dry away from heat.",
    materials: [
      "Road rubber on the toe and heel",
      "Plated foam for fast days",
      "Made in Elche, Spain"
    ],
    madeIn: "Elche, Spain",
    shipping: {
      sameDayCutoff: "1 pm PT",
      freeOver: 75,
      fee: 6,
      returnDays: 60,
    },
  },
    {
    id: 11,
    slug: "court-78",
    name: "COURT 78",
    category: "court",
    price: 128,
    currency: "USD",
    badge: "Best seller",
    tags: ["Resoleable","Leather"],
    description:
      "A chunky leather court shoe with a stitched toe bumper and a suede heel.",
    sizes: [6, 7, 8, 9, 10, 11, 12, 13],
    defaultColor: "cream",
    colors: [
      {
        id: "cream",
        name: "Cream . Forest",
        hex: "#efe7d6",
        images: imagesFor("court-78", "cream"),
      },
      {
        id: "black",
        name: "Black . Chalk",
        hex: "#1b1c1e",
        images: imagesFor("court-78", "black"),
      }
    ],
    highlights: [
  { value: "Rocker", label: "foam sole" },
  { value: "6 to 8 mm", label: "drop" },
  { value: "800 km", label: "outsole life" },
],
    fit: "True to size. Between sizes, go up one for long runs.",
    care: "Rinse off mud, hand wash with mild soap, air dry away from heat.",
    materials: [
      "Road rubber on the toe and heel",
      "Plated foam for fast days",
      "Made in Elche, Spain"
    ],
    madeIn: "Elche, Spain",
    shipping: {
      sameDayCutoff: "1 pm PT",
      freeOver: 75,
      fee: 6,
      returnDays: 60,
    },
  },
    {
    id: 12,
    slug: "mini-daily",
    name: "MINI DAILY",
    category: "kids",
    price:  64,
    currency: "USD",
    badge: "New",
    tags: ["Strap","Kids"],
    description:
      "The Daily for small feet: bungee laces, one strap, a sole that survives the playground.",
    sizes: [6, 7, 8, 9, 10, 11, 12, 13],
    defaultColor: "sky",
    colors: [
      {
        id: "sky",
        name: "Sky . Lime",
        hex: "#a9c6e6",
        images: imagesFor("mini-daily", "sky"),
      },
      {
        id: "peach",
        name: "Peach . Mint",
        hex: "#f2b79a",
        images: imagesFor("mini-daily", "peach"),
      }
    ],
    highlights: [
  { value: "Rocker", label: "foam sole" },
  { value: "6 to 8 mm", label: "drop" },
  { value: "800 km", label: "outsole life" },
],
    fit: "True to size, with a little room to grow. Measure their foot on our size guide.",
    care: "Machine wash cold in a laundry bag, air dry.",
    materials: [
      "Knit upper with a suede toe",
      "Bungee laces and one hook-and-loop strap",
      "Rubber sole with a toe guard"
    ],
    madeIn: "Elche, Spain",
    shipping: {
      sameDayCutoff: "1 pm PT",
      freeOver: 75,
      fee: 6,
      returnDays: 60,
    },
  },
    {
    id: 13,
    slug: "float",
    name: "FLOAT",
    category: "slip-ons",
    price: 88,
    currency: "USD",
    badge: "",
    tags: ["Foam"],
    description:
    "A one-piece foam slip-on for school runs, beach days and the walk to the car.",
    sizes: [6, 7, 8, 9, 10, 11, 12, 13],
    defaultColor: "sky",
    colors: [
      {
        id: "sky",
        name: "Sky",
        hex: "#a9c6e6",
        images: imagesFor("float", "sky"),
      },
    
    ],
    highlights: [
  { value: "Rocker", label: "foam sole" },
  { value: "6 to 8 mm", label: "drop" },
  { value: "800 km", label: "outsole life" },
],
    fit: "True to size. Between sizes, go up one for long runs.",
    care: "Rinse off mud, hand wash with mild soap, air dry away from heat.",
    materials: [
      "Road rubber on the toe and heel",
      "Plated foam for fast days",
      "Made in Elche, Spain"
    ],
    madeIn: "Elche, Spain",
    shipping: {
      sameDayCutoff: "1 pm PT",
      freeOver: 75,
      fee: 6,
      returnDays: 60,
    },
  },
    {
    id: 14,
    slug: "daily-low",
    name: "DAILY LOW",
    category: "everyday",
    price: 108,
    currency: "USD",
    badge: "New",
    tags: ["Wide fit","Knit"],
    description:
      "A low-cut take on The Daily with a thinner wave sole for warm days and cuffed trousers.",
    sizes: [6, 7, 8, 9, 10, 11, 12, 13],
    defaultColor: "oat",
    colors: [
      {
        id: "oat",
        name: "Oat . Clay",
        hex: "#e6dccb",
        images: imagesFor("daily-low", "oat"),
      },
      {
        id: "navy",
        name: "Navy . Sky",
        hex: "#22304d",
        images: imagesFor("daily-low", "navy"),
      }
    ],
    highlights: [
  { value: "Rocker", label: "foam sole" },
  { value: "6 to 8 mm", label: "drop" },
  { value: "800 km", label: "outsole life" },
],
    fit: "True to size with a roomy toe box.",
    care: "Brush off dry dirt, hand wash in cool soapy water, air dry.",
    materials: [
      "Knit upper made from recycled polyester",
      "Also made on a wide last",
      "Made in Elche, Spain"
    ],
    madeIn: "Elche, Spain",
    shipping: {
      sameDayCutoff: "1 pm PT",
      freeOver: 75,
      fee: 6,
      returnDays: 60,
    },
  },
  {
    id: 15,
    slug: "daily-mid",
    name: "DAILY MID",
    category: "everyday",
    price: 128,
    currency: "USD",
    badge: "New",
    tags: ["Knit"],
    description:
      "The Daily with a padded knit collar that hugs the ankle and a grippier outsole for wet streets.",
    sizes: [6, 7, 8, 9, 10, 11, 12, 13],
    defaultColor: "stone",
    colors: [
      {
        id: "stone",
        name: "Stone . Rust",
        hex: "#d9d4cb",
        images: imagesFor("daily-mid", "stone"),
      }
    ],
    highlights: [
  { value: "Rocker", label: "foam sole" },
  { value: "6 to 8 mm", label: "drop" },
  { value: "800 km", label: "outsole life" },
],
    fit: "True to size with a roomy toe box.",
    care: "Brush off dry dirt, hand wash in cool soapy water, air dry.",
    materials: [
      "Knit upper made from recycled polyester",
      "Also made on a wide last",
      "Made in Elche, Spain"
    ],
    madeIn: "Elche, Spain",
    shipping: {
      sameDayCutoff: "1 pm PT",
      freeOver: 75,
      fee: 6,
      returnDays: 60,
    },
  },
  {
    id: 16,
    slug: "weekender",
    name: "WEEKENDER",
    category: "everyday",
    price: 98,
    currency: "USD",
    badge: "Best seller",
    tags: ["Canvas"],
    description:
      "An organic canvas low-top with a vulcanised rubber sole that softens with every wash.",
    sizes: [6, 7, 8, 9, 10, 11, 12, 13],
    defaultColor: "ecru",
    colors: [
      {
        id: "ecru",
        name: "Ecru",
        hex: "#efe8da",
        images: imagesFor("weekender", "ecru"),
      },
      {
        id: "sage",
        name: "Sage",
        hex: "#b9c4ae",
        images: imagesFor("weekender", "sage"),
      }
    ],
    highlights: [
  { value: "Rocker", label: "foam sole" },
  { value: "6 to 8 mm", label: "drop" },
  { value: "800 km", label: "outsole life" },
],
    fit: "True to size with a roomy toe box.",
    care: "Brush off dry dirt, hand wash in cool soapy water, air dry.",
    materials: [
      "Organic cotton canvas upper",
      "Made in Elche, Spain"
    ],
    madeIn: "Elche, Spain",
    shipping: {
      sameDayCutoff: "1 pm PT",
      freeOver: 75,
      fee: 6,
      returnDays: 60,
    },
  },
  {
    id: 17,
    slug: "weekender-hi",
    name: "WEEKENDER HI",
    category: "everyday",
    price: 128,
    currency: "USD",
    badge: "Best seller",
    tags: ["Canvas"],
    description:
      "Our canvas high-top with a padded collar and a vulcanised sole, cut a little roomier at the toe.",
    sizes: [6, 7, 8, 9, 10, 11, 12, 13],
    defaultColor: "ink",
    colors: [
      {
        id: "ink",
        name: "Ink",
        hex: "#242a3c",
        images: imagesFor("weekender-hi", "ink"),
      }
    ],
    highlights: [
  { value: "Rocker", label: "foam sole" },
  { value: "6 to 8 mm", label: "drop" },
  { value: "800 km", label: "outsole life" },
],
    fit: "True to size with a roomy toe box.",
    care: "Brush off dry dirt, hand wash in cool soapy water, air dry.",
    materials: [
      "Organic cotton canvas upper",
      "Made in Elche, Spain"
    ],
    madeIn: "Elche, Spain",
    shipping: {
      sameDayCutoff: "1 pm PT",
      freeOver: 75,
      fee: 6,
      returnDays: 60,
    },
  },
  {
    id: 18,
    slug: "roamer",
    name: "ROAMER",
    category: "everyday",
    price: 138,
    currency: "USD",
    badge: "",
    tags: ["suede"],
    description:
      "A suede sneaker with a natural cork footbed and a gum rubber sole, for long days on your feet.",
    sizes: [6, 7, 8, 9, 10, 11, 12, 13],
    defaultColor: "tan",
    colors: [
      {
        id: "tan",
        name: "Tan",
        hex: "#a86e3c",
        images: imagesFor("roamer", "tan"),
      },
      {
        id: "slate",
        name: "Slate",
        hex: "#6f757b",
        images: imagesFor("roamer", "slate"),
      }
    ],
    highlights: [
  { value: "Rocker", label: "foam sole" },
  { value: "6 to 8 mm", label: "drop" },
  { value: "800 km", label: "outsole life" },
],
    fit: "True to size with a roomy toe box.",
    care: "Brush off dry dirt, hand wash in cool soapy water, air dry.",
    materials: [
      "Brushed suede upper",
      "Made in Elche, Spain"
    ],
    madeIn: "Elche, Spain",
    shipping: {
      sameDayCutoff: "1 pm PT",
      freeOver: 75,
      fee: 6,
      returnDays: 60,
    },
  },
  {
    id: 19,
    slug: "daily-trek",
    name: "Daily TREK",
    category: "everyday",
    price: 132,
    currency: "USD",
    badge: "",
    tags: ["Knit"],
    description:
      "Our everyday shoe on a deeper lugged outsole, for parks, gravel paths and city winters.",
    sizes: [6, 7, 8, 9, 10, 11, 12, 13],
    defaultColor: "bark",
    colors: [
      {
        id: "bark",
        name: "Bark . Orange",
        hex: "#6b5a48",
        images: imagesFor("daily-trek", "bark"),
      }
    ],
    highlights: [
  { value: "Rocker", label: "foam sole" },
  { value: "6 to 8 mm", label: "drop" },
  { value: "800 km", label: "outsole life" },
],
    fit: "True to size with a roomy toe box.",
    care: "Brush off dry dirt, hand wash in cool soapy water, air dry.",
    materials: [
      "Knit upper made from recycled polyester",
      "Made in Elche, Spain"
    ],
    madeIn: "Elche, Spain",
    shipping: {
      sameDayCutoff: "1 pm PT",
      freeOver: 75,
      fee: 6,
      returnDays: 60,
    },
  },
  {
    id: 20,
    slug: "plaza",
    name: "PLAZA",
    category: "everyday",
    price: 126,
    currency: "USD",
    badge: "",
    tags: ["Suede"],
    description:
      "A suede and mesh sneaker in a seventies running shape, on soft foam that is made for walking.",
    sizes: [6, 7, 8, 9, 10, 11, 12, 13],
    defaultColor: "cream",
    colors: [
      {
        id: "cream",
        name: "Cream . Green",
        hex: "#efe7d6",
        images: imagesFor("plaza", "cream"),
      },
      {
        id: "grey",
        name: "Grey . Blue",
        hex: "#c9cdd2",
        images: imagesFor("plaza", "grey"),
      }
    ],
    highlights: [
  { value: "Rocker", label: "foam sole" },
  { value: "6 to 8 mm", label: "drop" },
  { value: "800 km", label: "outsole life" },
],
    fit: "True to size with a roomy toe box.",
    care: "Brush off dry dirt, hand wash in cool soapy water, air dry.",
    materials: [
      "Brushed suede upper",
      "Made in Elche, Spain"
    ],
    madeIn: "Elche, Spain",
    shipping: {
      sameDayCutoff: "1 pm PT",
      freeOver: 75,
      fee: 6,
      returnDays: 60,
    },
  },
  {
    id: 21,
    slug: "pace",
    name: "PACE",
    category: "everyday",
    price: 116,
    currency: "USD",
    badge: "New",
    tags: ["Wide fit","Mesh"],
    description:
      "A light mesh sneaker with a rocker foam sole that rolls you forward on long city walks.",
    sizes: [6, 7, 8, 9, 10, 11, 12, 13],
    defaultColor: "sand",
    colors: [
      {
        id: "sand",
        name: "Sand . Coral",
        hex: "#e2d6c2",
        images: imagesFor("pace", "sand"),
      }
    ],
    highlights: [
  { value: "Rocker", label: "foam sole" },
  { value: "6 to 8 mm", label: "drop" },
  { value: "800 km", label: "outsole life" },
],
    fit: "True to size with a roomy toe box.",
    care: "Brush off dry dirt, hand wash in cool soapy water, air dry.",
    materials: [
      "Engineered mesh upper",
      "Also made on a wide last",
      "Made in Elche, Spain"
    ],
    madeIn: "Elche, Spain",
    shipping: {
      sameDayCutoff: "1 pm PT",
      freeOver: 75,
      fee: 6,
      returnDays: 60,
    },
  },




];
