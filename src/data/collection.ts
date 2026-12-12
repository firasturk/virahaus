/*
 * The real ViraHaus collection: the plants from the Instagram Reels (each with its
 * own video), the cuttings from the cuttings carousel, and the rainforest vivarium
 * from the launch Reel. Pot and cutting sizes are working estimates.
 */
import type { Product } from "./products";
import type { ProductExtra, Size } from "./products-extra";

const M = "/media/plants";
const POT9: Size = { w: 9, h: 22 };
const POT12: Size = { w: 12, h: 30 };
const CUTTING: Size = { w: 6, h: 12 };

type Pair = readonly [string, string];
type Care = { light: Pair; humidity: Pair; water: Pair };
const LIGHT = { bright: ["Bright, indirect", "قوي وغير مباشر"], filtered: ["Filtered", "مُصفّى، مش مباشر"], low: ["Medium to low", "متوسط لخفيف"] } as const;
const HUM = { high: ["High", "عالية"], veryHigh: ["Very high — terrarium", "عالية كتير — تيراريوم"], medHigh: ["Medium–high", "متوسطة لعالية"] } as const;
const WATER = {
  moist: ["Keep lightly moist", "خلّي التربة رطبة رطوبة خفيفة"],
  dryTop: ["Let the top dry between waterings", "خلّي وجه التربة ينشف قبل ما تسقي"],
  cup: ["Fill the cup, keep the soil just damp", "عبّي الكاسة بالنص، والتربة رطبة خفيف"],
} as const;

interface Entry {
  slug: string;
  no?: string;
  name: string;
  latin?: string;
  price: number;
  tagline: string;
  description: string;
  care: Care;
  size: Size;
  video?: boolean;
  ar: { name: string; tagline: string; description: string };
}

const reel = (e: Entry): Entry => ({ ...e, video: true });

const PLANTS: Entry[] = [
  reel({ slug: "begonia-furia", no: "01", name: "Furia Begonia", latin: "Begonia 'Furia'", price: 40, tagline: "Hot pink spots on a dark leaf.", description: "Dark, glossy leaves splashed with hot pink spots. A rare begonia grown in our studio in Amman. One plant, exactly as in the video.", care: { light: LIGHT.filtered, humidity: HUM.high, water: WATER.moist }, size: POT9, ar: { name: "بيغونيا فوريا", tagline: "نقط زهري فاقع على ورق غامق.", description: "ورق غامق ولامع مرشوش بنقط زهري فاقع. بيغونيا نادرة مزروعة بالستوديو تبعنا بعمّان. نبتة وحدة، نفس اللي بالفيديو." } }),
  reel({ slug: "begonia-julau", no: "02", name: "Julau Begonia", latin: "Begonia julau", price: 25, tagline: "Bold pink bands on a dark leaf.", description: "Bold pink bands across a dark leaf, from the forests of Borneo. Loves humidity, so it is perfect for a terrarium.", care: { light: LIGHT.filtered, humidity: HUM.veryHigh, water: WATER.moist }, size: POT9, ar: { name: "بيغونيا جولاو", tagline: "خطوط زهري عريضة على ورق غامق.", description: "خطوط زهري عريضة على ورقة غامقة، أصلها من غابات بورنيو. بتحب الرطوبة، فهي مثالية للتيراريوم." } }),
  reel({ slug: "begonia-maculata-pink", no: "03", name: "Pink Maculata", latin: "Begonia maculata 'Pink Variegated'", price: 70, tagline: "Pink, cream and green on every leaf.", description: "Pink, cream and green on every leaf, with silver polka dots. No two leaves alike. A rare variegated form of the polka dot begonia.", care: { light: LIGHT.bright, humidity: HUM.medHigh, water: WATER.dryTop }, size: POT9, ar: { name: "ماكولاتا وردية", tagline: "زهري وكريمي وأخضر على كل ورقة.", description: "زهري وكريمي وأخضر على كل ورقة، مع نقط فضية. ولا ورقة بتشبه الثانية. نسخة مبرقشة ونادرة من البيغونيا المنقّطة." } }),
  reel({ slug: "labisia-turtle-back", no: "04", name: "Turtle Back", latin: "Labisia 'Turtle Back'", price: 20, tagline: "Quilted leaves, like a turtle shell.", description: "Quilted leaves with raised veins, like a turtle shell. A slow-growing understory plant that loves a vivarium.", care: { light: LIGHT.low, humidity: HUM.veryHigh, water: WATER.moist }, size: POT9, ar: { name: "لابيسيا ظهر السلحفاة", tagline: "ورق منفوخ متل صدفة السلحفاة.", description: "ورق منفوخ وعروقه بارزة، متل صدفة السلحفاة. نبتة بطيئة من أرض الغابة، بتحب الفيفاريوم." } }),
  reel({ slug: "labisia-electric-pink", no: "05", name: "Electric Pink", latin: "Labisia pumila 'Electric Pink'", price: 20, tagline: "A glowing pink midrib and edge.", description: "Dark leaves with a glowing pink midrib and edge. Slow-growing, made for a vivarium.", care: { light: LIGHT.low, humidity: HUM.veryHigh, water: WATER.moist }, size: POT9, ar: { name: "لابيسيا إلكتريك بينك", tagline: "عرق وحافة زهري بيلمعوا.", description: "ورق غامق بعرق نص وحافة زهري بيلمعوا. بطيئة النمو، ومعمولة للفيفاريوم." } }),
  reel({ slug: "begonia-amphioxus", no: "06", name: "Amphioxus Begonia", latin: "Begonia amphioxus", price: 20, tagline: "Narrow leaves, maroon spots, red edge.", description: "Narrow, pointed leaves with maroon spots and a red edge. Native to Sabah, Borneo, and happiest in a closed terrarium.", care: { light: LIGHT.filtered, humidity: HUM.veryHigh, water: WATER.moist }, size: POT9, ar: { name: "بيغونيا أمفيوكسس", tagline: "ورق رفيع، نقط عنابية وحافة حمرا.", description: "ورق رفيع ومدبب بنقط عنابية وحافة حمرا. أصلها من صباح ببورنيو، وبتكون بأحسن حالها بتيراريوم مسكّر." } }),
  reel({ slug: "begonia-rex-bostella", no: "07", name: "Bostella Rex", latin: "Begonia rex 'Bostella'", price: 15, tagline: "Silver, pink and burgundy on every leaf.", description: "A rex begonia with leaves flecked in silver, pink and burgundy, from a dark centre to a dark edge.", care: { light: LIGHT.bright, humidity: HUM.high, water: WATER.dryTop }, size: POT9, ar: { name: "بيغونيا ريكس بوستيلا", tagline: "فضي وزهري وعنابي على كل ورقة.", description: "بيغونيا ريكس ورقها مرقّط بالفضي والزهري والعنابي، من نص غامق لحافة غامقة." } }),
  reel({ slug: "begonia-don-miller", no: "08", name: "Don Miller Begonia", latin: "Begonia 'Don Miller'", price: 15, tagline: "Silvery, textured leaves with red edges.", description: "Silvery, textured leaves with dark veins, red edges and pink-red undersides.", care: { light: LIGHT.filtered, humidity: HUM.medHigh, water: WATER.dryTop }, size: POT9, ar: { name: "بيغونيا دون ميلر", tagline: "ورق فضي محفور بحواف حمرا.", description: "ورق فضي محفور بعروق غامقة وحواف حمرا، ومن تحت زهري محمر." } }),
  reel({ slug: "polka-dot-begonia", no: "09", name: "Polka Dot Begonia", latin: "Begonia maculata", price: 10, tagline: "Silver spots, red undersides.", description: "Long leaves covered in silver spots, with red undersides. Grows upright on cane stems.", care: { light: LIGHT.bright, humidity: HUM.medHigh, water: WATER.dryTop }, size: POT9, ar: { name: "بيغونيا ماكولاتا المنقّطة", tagline: "نقط فضية، ومن تحت أحمر.", description: "ورق طويل مغطى بنقط فضية، ومن تحت أحمر. بتطلع لفوق على سيقان متل القصب." } }),
  reel({ slug: "piper-argyrites-silver", no: "10", name: "Silver Piper", latin: "Piper argyrites 'Silver'", price: 10, tagline: "Pewter-silver on deep-green hearts.", description: "Pewter-silver zones across deep-green, heart-shaped leaves. A compact vine that creeps, trails or climbs.", care: { light: LIGHT.filtered, humidity: HUM.high, water: WATER.moist }, size: POT9, ar: { name: "بايبر فضي", tagline: "فضي رصاصي على قلوب خضرا غامقة.", description: "مساحات فضية رصاصية على ورق أخضر غامق على شكل قلب. متسلقة صغيرة بتزحف أو بتتدلّى أو بتطلع لفوق." } }),
  reel({ slug: "philodendron-brandtianum", no: "11", name: "Silver Leaf Philodendron", latin: "Philodendron brandtianum", price: 10, tagline: "Olive-green hearts painted with silver.", description: "The silver-leaf philodendron: olive-green hearts painted with silver between the veins. Easy, and happy to climb.", care: { light: LIGHT.bright, humidity: HUM.medHigh, water: WATER.dryTop }, size: POT9, ar: { name: "فيلوديندرون براندتيانوم", tagline: "قلوب زيتية مدهونة فضي.", description: "الفيلوديندرون الفضي: قلوب خضرا زيتية مدهونة بالفضي بين العروق. سهلة، وبتحب تتسلق." } }),
  reel({ slug: "queen-anthurium", no: "12", name: "Queen Anthurium", latin: "Anthurium warocqueanum", price: 35, tagline: "One long, velvety leaf.", description: "The queen of anthuriums: long, velvety, dark leaves with pale veins. Wants warmth and high humidity.", care: { light: LIGHT.filtered, humidity: HUM.veryHigh, water: WATER.moist }, size: POT12, ar: { name: "أنثوريوم الملكة", tagline: "ورقة طويلة مخملية.", description: "ملكة الأنثوريوم: ورق طويل ومخملي وغامق بعروق فاتحة. بتحب الدفا والرطوبة العالية." } }),
  reel({ slug: "sonerila-white-spotted", no: "13", name: "White Spotted Sonerila", latin: "Sonerila 'White Spotted'", price: 25, tagline: "Green leaves covered in white dots.", description: "Green leaves covered in white dots, with small pink flowers. A terrarium classic.", care: { light: LIGHT.low, humidity: HUM.veryHigh, water: WATER.moist }, size: POT9, ar: { name: "سونيريلا المنقّطة بالأبيض", tagline: "ورق أخضر مغطى بنقط بيضا.", description: "ورق أخضر مغطى بنقط بيضا، وورد زهري صغير. من كلاسيكيات التيراريوم." } }),
  reel({ slug: "begonia-botanicaz-13", no: "14", name: "Botanicaz 13", latin: "Begonia 'Botanicaz 13'", price: 60, tagline: "A rare hybrid with a frosted edge.", description: "A rare hybrid: ((darthvaderiana × malachosticta) × lambii) × darthvaderiana. Dark, ruffled leaves with a frosted edge.", care: { light: LIGHT.low, humidity: HUM.veryHigh, water: WATER.moist }, size: POT9, ar: { name: "بيغونيا بوتانيكاز ١٣", tagline: "هجين نادر بحافة متل الصقيع.", description: "هجين نادر من سلالة الدارث فيداريانا. ورق غامق ومكشكش بحافة متل الصقيع." } }),
  reel({ slug: "begonia-snow-white-dark", no: "15", name: "Snow White Dark", latin: "Begonia 'Snow White Dark'", price: 25, tagline: "Silver-white leaves traced in dark green.", description: "Silver-white leaves traced in dark green, with a red flower spike.", care: { light: LIGHT.filtered, humidity: HUM.high, water: WATER.dryTop }, size: POT9, ar: { name: "بيغونيا سنو وايت دارك", tagline: "ورق أبيض فضي مرسوم بالأخضر الغامق.", description: "ورق أبيض فضي مرسوم بخطوط خضرا غامقة، مع سنبلة ورد حمرا." } }),
  reel({ slug: "begonia-listada", no: "16", name: "Listada Begonia", latin: "Begonia listada", price: 25, tagline: "Velvet leaves split by a lime stripe.", description: "Dark, velvety leaves split by a bright lime stripe.", care: { light: LIGHT.filtered, humidity: HUM.high, water: WATER.dryTop }, size: POT9, ar: { name: "بيغونيا ليستادا", tagline: "ورق مخملي بخط ليموني بالنص.", description: "ورق غامق ومخملي بنصّه خط أخضر ليموني فاتح." } }),
  reel({ slug: "begonia-burkillii-silver-edge", no: "17", name: "Silver Edge Begonia", latin: "Begonia burkillii 'Silver Edge'", price: 15, tagline: "Dark leaves with a silver edge.", description: "Dark leaves with a silver edge. Loves humidity, so it lives best in a terrarium.", care: { light: LIGHT.filtered, humidity: HUM.veryHigh, water: WATER.moist }, size: POT9, ar: { name: "بيغونيا بوركيلي سيلفر إدج", tagline: "ورق غامق بحافة فضية.", description: "ورق غامق بحافة فضية. بتحب الرطوبة، فبتعيش أحسن إشي بالتيراريوم." } }),
  reel({ slug: "persian-shield", no: "18", name: "Persian Shield", latin: "Strobilanthes dyerianus", price: 10, tagline: "Metallic purple and silver.", description: "Metallic purple and silver on every leaf. Fast and easy.", care: { light: LIGHT.bright, humidity: HUM.medHigh, water: WATER.moist }, size: POT9, ar: { name: "الدرع الفارسي", tagline: "بنفسجي وفضي معدني.", description: "بنفسجي وفضي معدني على كل ورقة. سريعة وسهلة." } }),
  reel({ slug: "cryptanthus-pink-starlite", no: "19", name: "Pink Starlite", latin: "Cryptanthus 'Pink Starlite'", price: 10, tagline: "A pink earth star.", description: "A pink earth star, striped in cream and green. Perfect for a jar.", care: { light: LIGHT.bright, humidity: HUM.medHigh, water: WATER.cup }, size: POT9, ar: { name: "كريبتانثوس بينك ستارلايت", tagline: "نجمة أرض زهرية.", description: "نجمة أرض زهرية، مخططة بالكريمي والأخضر. مثالية للبرطمان." } }),
];

const cutting = (slug: string, name: string, nameAr: string, tagline: string, taglineAr: string): Entry => ({
  slug: `cutting-${slug}`,
  name: `${name} Cutting`,
  price: 7,
  tagline,
  description: `${tagline} A fresh cutting from our own plants, ready to root in moss or straight into a terrarium. One cutting, exactly as in the photo.`,
  care: { light: LIGHT.filtered, humidity: HUM.veryHigh, water: WATER.moist },
  size: CUTTING,
  ar: { name: `عُقلة ${nameAr}`, tagline: taglineAr, description: `${taglineAr} عُقلة طازة من نباتاتنا، جاهزة تجذّر بالموس أو تنزرع مباشرة بالتيراريوم. عُقلة وحدة، نفس اللي بالصورة.` },
});

const CUTTINGS: Entry[] = [
  cutting("trailing-vine", "Trailing Vine", "المتسلقة", "A trailing vine, ready to root.", "متسلقة بتتدلّى، جاهزة تجذّر."),
  cutting("coin-leaf", "Coin Leaf", "ورق العملة", "Coin leaves with blush edges.", "ورق متل العملة بحواف زهرية."),
  cutting("quilted-leaf", "Quilted Leaf", "الورق المنفوخ", "Quilted leaves, deep green.", "ورق منفوخ، أخضر غامق."),
  cutting("blue-fern", "Blue Fern", "السعف الأزرق", "Blue, fern-like fronds.", "سعف أزرق متل السرخس."),
];

const toProduct = (e: Entry): Product => ({
  slug: e.slug,
  name: e.name,
  latin: e.latin,
  category: "plants",
  price: e.price,
  tagline: e.tagline,
  description: e.description,
  images: e.video ? [`${M}/${e.slug}.jpg`, `${M}/${e.slug}-2.jpg`] : [`${M}/${e.slug}.jpg`],
  video: e.video ? `${M}/${e.slug}.mp4` : undefined,
  variants: { name: "Plant", options: [{ label: "As shown", delta: 0 }] },
  specs: [
    { label: "Light", value: e.care.light[0] },
    { label: "Humidity", value: e.care.humidity[0] },
    { label: "Water", value: e.care.water[0] },
    ...(e.no ? [{ label: "Collection", value: `No. ${e.no}, grown in Amman` }] : []),
  ],
});

const toExtra = (e: Entry): ProductExtra => ({
  shape: e.slug.startsWith("cutting") ? "air" : "pot",
  sizes: [e.size],
  ar: {
    name: e.ar.name,
    tagline: e.ar.tagline,
    description: e.ar.description,
    variantName: "النبتة",
    options: ["متل ما بالصورة"],
    specs: [
      { label: "الضوء", value: e.care.light[1] },
      { label: "الرطوبة", value: e.care.humidity[1] },
      { label: "الري", value: e.care.water[1] },
      ...(e.no ? [{ label: "المجموعة", value: `رقم ${e.no}، مزروعة بعمّان` }] : []),
    ],
  },
});

/* The vivarium from the launch Reel. */
export const RAINFOREST: Product = {
  slug: "rainforest-vivarium",
  name: "Rainforest Vivarium",
  category: "vivarium",
  price: 1800,
  tagline: "A rainforest, made to order.",
  description:
    "This one started as an empty glass box. A carved background, lianas, moss and dozens of rare plants, under built-in light and automatic misting. Every vivarium is built from scratch for its room: tell us your space and we build it for you.",
  images: ["/media/products/rainforest-vivarium.jpg"],
  variants: { name: "Build", options: [{ label: "As shown", delta: 0 }] },
  specs: [
    { label: "Light", value: "Built-in LED on a daily timer" },
    { label: "Water", value: "Automatic misting" },
    { label: "Background", value: "Carved by hand, planted" },
    { label: "Delivery", value: "We deliver, place and set it up" },
  ],
};

const RAINFOREST_EXTRA: ProductExtra = {
  shape: "tank",
  sizes: [{ w: 90, d: 45, h: 90 }],
  ar: {
    name: "فيفاريوم الغابة المطيرة",
    tagline: "غابة مطيرة، معمولة حسب الطلب.",
    description:
      "هاد بلّش صندوق زجاج فاضي. خلفية منحوتة، ومتسلقات، وموس، وعشرات النباتات النادرة، مع إضاءة مدمجة ورذاذ أوتوماتيكي. كل فيفاريوم بنبنيه من الصفر للغرفة تبعته: احكيلنا عن مساحتك وبنبنيه إلك.",
    variantName: "البناء",
    options: ["متل ما بالصورة"],
    specs: [
      { label: "الإضاءة", value: "LED مدمج بتايمر يومي" },
      { label: "الري", value: "رذاذ أوتوماتيكي" },
      { label: "الخلفية", value: "منحوتة باليد ومزروعة" },
      { label: "التوصيل", value: "بنوصله وبنركّبه" },
    ],
  },
};

export const COLLECTION_PLANTS: Product[] = [...PLANTS, ...CUTTINGS].map(toProduct);
export const COLLECTION_EXTRA: Record<string, ProductExtra> = {
  ...Object.fromEntries([...PLANTS, ...CUTTINGS].map((e) => [e.slug, toExtra(e)])),
  [RAINFOREST.slug]: RAINFOREST_EXTRA,
};
