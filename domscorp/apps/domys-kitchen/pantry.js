// What the app knows about ingredients: their names, what can stand in for them, and how to build a pot from odds and ends.
// [key, label, words that mean it]. Order matters: longer, more exact names come before the short ones.
const PANTRY = [
  ["", "", "coconut water( or plain water)?|stock from the chicken|(warm |clean drinking )?water( for the tz)?|\\bsalt\\b"], // taken for granted
  ["suya", "chichinga powder", "(chichinga|suya|kh?ebab|tankora|yaji)( (powder|spice|pepper|mix))?( \\(suya spice\\))?"],
  ["sausage", "sausage", "((beef|chicken|pork)( or (beef|chicken|pork))? )?(sausages?|frankfurters?|hot ?dogs?)"],
  ["gizzard", "chicken gizzard", "(chicken )?gizzards?"], ["guineafowl", "guinea fowl", "guinea ?fowls?|ak[oɔ][mn]f[eɛ3]m"],
  ["stockcube", "stock cubes", "((chicken|beef|fish|vegetable) )?\\b(stock|bouillon|seasoning)\\b( cubes?)?|maggi|onga|royco"],
  ["akyeke", "akyeke", "(ready-made )?akyek[eɛ3]|ach[eé]k[eé]|atti?[eé]k[eé]|cassava couscous"],
  ["fufuflour", "fufu flour", "(plantain or cocoyam )?fufu( flour| powder)?"],
  ["cassavaflour", "cassava flour", "cassava flour|kokonte"],
  ["cassavadough", "cassava dough", "cassava dough"],
  ["tombrown", "roasted corn flour", "(roasted|toasted) (corn|maize) ?(flour|meal)|tom ?brown( \\(roasted corn flour\\))?|ablemamu"],
  ["oats", "oats", "((rolled|quaker|porridge|instant) )?\\boats?\\b|oatmeal"],
  ["wheat", "cracked wheat or bulgur", "(cracked|crushed) wheat( or bulg[ua]r)?|bulg[ua]r( wheat)?|\\bwheat\\b(?! flour)( grains)?"],
  ["crushedcorn", "crushed corn", "crushed (white )?(corn|maize)( \\(hominy\\))?|hominy|oblayo+|\\bsamp\\b"],
  ["corngrits", "corn grits", "(fine )?(white )?(corn|maize) grits|\\bgrits\\b|ek[uow]+[ea]gbe+mi"],
  ["corndough", "corn dough", "(fermented )?corn dough|maize dough"],
  ["milletflour", "millet flour", "millet( flour)?"],
  ["maizeflour", "maize flour", "(corn|maize) ?(flour|meal)|\\bmaize\\b|polenta"],
  ["semolina", "semolina", "semolina|semovita"],
  ["palmnut", "palm nut cream", "(tinned )?palm ?nuts?( cream| concentrate| paste)?|cream of palm|banga"],
  ["palmoil", "palm oil", "palm oil|zomi"],
  ["groundnutpaste", "groundnut paste", "(smooth )?(ground ?nut|peanut) (paste|butter)|nkate ?nkwan paste"],
  ["groundnuts", "groundnuts", "(roasted )?(ground ?nuts?|peanuts?)(?! oil)|nkatie"],
  ["wrappers", "spring roll wrappers", "(spring ?roll|samosa) (wrappers?|wraps?|sheets?|pastry)|filo( pastry)?"],
  ["coconut", "dry coconut", "((dry|dried|fresh|grated|desiccated) )+coconuts?|coconut flesh"],
  ["coconutmilk", "coconut milk", "coconut( milk| cream)?(?! oil)"],
  ["tigernut", "tiger nuts", "(dried )?tiger ?nuts?( \\(atadwe\\))?|atadwe"],
  ["yoghurt", "yoghurt", "((natural|plain|greek) )?yog(h)?urt"],
  ["condensed", "condensed milk", "condensed milk"], ["milkpowder", "milk powder", "milk powder|powdered milk|nido|cowbell"],
  ["evapmilk", "evaporated milk", "(evaporated|ideal|tinned) milk"], ["milk", "fresh milk", "(fresh )?\\bmilk\\b"],
  ["avocado", "avocado", "avocados?|\\bpears?\\b"], ["vanilla", "vanilla", "vanilla( essence| extract)?"], ["cornstarch", "corn starch", "corn ?starch|custard powder"],
  ["tomatopaste", "tomato paste", "tomato(es)? (paste|puree|purée)|tin tomato"],
  ["tintomato", "tinned tomatoes", "(tinned|canned|chopped) tomato(es)?|passata"],
  ["tomato", "tomatoes", "(large |fresh )*tomato(e?s)?"],
  ["springonion", "spring onions", "(spring|green) onions?|scallions?|leeks?"],
  ["onion", "onions", "onions?|shallots?|gyeene"],
  ["bellpepper", "bell pepper", "((red|green|yellow) )?(bell|sweet) peppers?|capsicum|(green|red) peppers?"],
  ["blackpepper", "black pepper", "(black|white) pepper|hwentia"],
  ["chilli", "chilli powder", "(dried|ground) (chill?i|pepper)|chill?i (powder|flakes)|pepper powder|cayenne"],
  ["hotpepper", "hot peppers", "(hot|scotch bonnet|habanero) peppers?|scotch bonnets?|kpakpo shito|habaneros?|chill?i(es|s)?|\\bpeppers?\\b"],
  ["groundginger", "ground ginger", "(ground|powdered) ginger|ginger powder"],
  ["ginger", "fresh ginger", "(fresh )?ginger"],
  ["garlicpowder", "garlic powder", "garlic powder|garlic granules"],
  ["garlic", "garlic", "garlic( cloves?)?"],
  ["corned", "corned beef", "corned beef"],
  ["wele", "wele", "wele|cow ?skin|ponmo|kanda"],
  ["beef", "beef", "(salted )?beef( \\(tolo beef\\))?|tolo|mince|steak|cow meat"],
  ["goat", "goat meat", "goat( meat)?|chevon"],
  ["lamb", "lamb or mutton", "lamb|mutton|sheep"],
  ["pork", "pork", "pork|domedo"],
  ["chicken", "chicken", "chicken( pieces)?|turkey(?! berr)"],
  ["koobi", "koobi or momoni", "(koobi|momoni)( or (koobi|momoni))?|kako|salted fish|stockfish"],
  ["tinnedfish", "tinned fish", "(tinned|canned) (fish|tuna|mackerel|sardines?|salmon)|sardines?|tuna|geisha"],
  ["smokedfish", "smoked fish", "smoked( or dried)? (fish|mackerel|tuna|salmon|herrings?)"],
  ["driedshrimp", "dried fish or shrimp powder", "(ground )?dried (herrings?|shrimps?|fish|prawns?|anchov(y|ies))( or shrimp)?|(shrimp|fish|crayfish) powder|crayfish|keta school ?boys"],
  ["shrimp", "prawns or shrimp", "shrimps?|prawns?"],
  ["crab", "crab", "(cleaned )?crabs?"],
  ["snails", "snails", "(large )?snails?|nwa"],
  ["freshfish", "fresh fish", "fresh firm fish|(whole )?tilapia|red snapper|\\bfish\\b|grouper|salmon|mackerel|cassava ?fish|\\bcod\\b"],
  ["gardenegg", "garden eggs", "garden eggs?|nyaadewa"],
  ["aubergine", "aubergine", "aubergines?|egg ?plants?"],
  ["egg", "eggs", "\\beggs?\\b"],
  ["mushroom", "mushrooms", "mushrooms?|mmire"],
  ["turkeyberry", "turkey berries", "turkey berr(y|ies)|abeduru|kwahu nsusua"],
  ["courgette", "courgette", "courgettes?|zucchinis?"],
  ["okro", "okro", "(fresh )?okr[oa]s?"],
  ["kontomire", "kontomire", "(young )?kontomire( \\(cocoyam leaves\\)| leaves)?|cocoyam leaves|taro leaves"],
  ["jute", "ademe or ayoyo leaves", "(ademe|ayoyo)( \\(jute\\))?( leaves)?|jute( leaves| mallow)?|ewedu|molokhia"],
  ["spinach", "spinach", "spinach|alefu|bokoboko|callaloo|chard"],
  ["kale", "kale", "kale|collards?|spring greens"],
  ["cabbage", "cabbage", "(medium )?cabbages?"],
  ["carrot", "carrots", "carrots?"],
  ["mixedveg", "green beans or peas", "green beans?|\\bpeas\\b|mixed veg(etables)?|\\b(sweet ?)?corn\\b"],
  ["agushi", "agushi", "(ground )?(agushi|egusi)( \\(melon seeds\\))?|melon seeds|akatoa|neri"],
  ["pumpkinseed", "pumpkin seeds", "pumpkin seeds?|pepitas"],
  ["tinnedbeans", "tinned beans", "(tinned|canned) (black.?eyed )?beans|baked beans"],
  ["otherbeans", "other dried beans", "other dried beans|(kidney|red|pinto|white|brown|butter|haricot) beans|lentils|bambara( beans)?|aboboi"],
  ["beans", "black-eyed beans", "(dried )?black.?eyed? (beans|peas)|cow ?peas|\\bbeans?\\b"],
  ["waakyeleaf", "waakye leaves", "(dried )?waakye leaves( \\(sorghum stalk leaves\\))?|sorghum leaves"],
  ["bakingpowder", "baking powder", "baking powder"],
  ["bicarb", "bicarbonate of soda", "bicarb(onate of soda)?|baking soda|kaun"],
  ["rice", "rice", "(broken or )?((plain|white|jasmine|long grain|basmati|perfumed|local|brown)( or other perfumed)? )?rice"],
  ["cocoyam", "cocoyam", "cocoyams?|mankani|taro"],
  ["sweetpotato", "sweet potatoes", "sweet potato(es)?"],
  ["potato", "potatoes", "(irish )?potato(es)?"],
  ["yam", "yam", "yams?|bayere"],
  ["plantain", "plantain", "((un)?ripe |green )?plantains?|bananas?"],
  ["cassava", "fresh cassava", "cassava|bankye|yuca"],
  ["gari", "gari", "\\bgarr?i\\b"],
  ["pasta", "spaghetti or noodles", "spaghetti|pasta|macaroni|talia|noodles?|indomie"],
  ["couscous", "couscous", "couscous"],
  ["bread", "bread", "(tea bread or )?(sugar |tea |butter )?\\bbread\\b(?! flour)"], ["tea", "tea bags", "tea ?bags?|lipton|\\btea\\b"], ["milo", "Milo or cocoa powder", "milo( or cocoa powder)?|cocoa( powder)?|drinking chocolate|bournvita|ovaltine"],
  ["flour", "plain flour", "((plain|wheat|white|strong|bread|soft) )*flour"],
  ["yeast", "yeast", "(instant )?yeast"],
  ["margarine", "margarine or butter", "margarine(, melted)?|butter|blue band"],
  ["oil", "vegetable oil", "(groundnut|peanut) oil|shea( or vegetable)? (oil|butter)|(vegetable|sunflower|cooking|olive|coconut|frytol|canola)? ?oil|frytol"],
  ["sugar", "sugar", "sugar"], ["honey", "honey", "honey"],
  ["curry", "curry powder", "curry( powder)?"], ["thyme", "dried thyme", "(dried )?thyme"], ["bay", "bay leaves", "bay (leaves|leaf)"],
  ["cloves", "cloves", "cloves?|pepre"], ["aniseed", "aniseed", "ani(s|seed)|nketenkete|fennel"],
  ["nutmeg", "nutmeg", "(grated )?nutmeg"], ["cinnamon", "cinnamon", "cinnamon"],
  ["dawadawa", "dawadawa", "(ground )?dawadawa|locust beans?|iru"], ["miso", "miso", "miso"],
  ["prekese", "prekese", "prekese|aidan fruit"],
  ["lemon", "lemon or lime", "lemons?( or limes?)?|limes?"], ["vinegar", "vinegar", "vinegar"],
  ["hibiscus", "sobolo petals", "(dried )?hibiscus( \\(sobolo\\))?( petals)?|sobolo|bissap"],
  ["pineapple", "pineapple", "pineapples?"], ["orange", "oranges", "oranges?"]
].map(([key, label, words]) => ({ key, label, rx: new RegExp(words, "i") }));
const NAME = Object.fromEntries(PANTRY.map(p => [p.key, p.label]));

// The things most kitchens have, shown as buttons.
const COMMON = "onion tomato tomatopaste hotpepper ginger garlic oil palmoil rice beans plantain yam gari egg chicken beef freshfish smokedfish tinnedfish okro gardenegg cabbage kontomire carrot groundnutpaste".split(" ");

const MEAT_LESS = "Use two good handfuls, torn. Add them for the last 10 minutes.";
const meats = (...k) => k.map(x => [x, { chicken: "It cooks faster, so start checking after 25 minutes. It must be cooked through to the bone.", beef: "Simmer until tender, about 40 minutes.", goat: "Simmer until tender. It can take an hour or more.",
  lamb: "Simmer until tender, 45 minutes to an hour.", pork: "Simmer until tender and cooked through, about 40 minutes.", freshfish: "Leave out the long simmering. Add the fish for the last 10 to 12 minutes and don't stir.", guineafowl: "It is tougher than chicken, so simmer it until tender, about 45 minutes.", mushroom: MEAT_LESS }[x]]);

// What can take the place of something: [what, how].
const SWAPS = {
  goat: meats("lamb", "beef", "chicken", "pork", "freshfish", "mushroom"), beef: [["goat", meats("goat")[0][1]], ["lamb", meats("lamb")[0][1]], ...meats("chicken", "pork"), ["corned", "Skip the boiling. Stir it in for the last 5 minutes."], ["mushroom", MEAT_LESS]],
  chicken: meats("goat", "beef", "lamb", "pork", "freshfish", "guineafowl", "mushroom"),
  guineafowl: meats("chicken"), gizzard: meats("chicken"), pork: meats("beef", "lamb", "chicken"),
  suya: [["groundnuts", "Grind half a cup of plain roasted ones until powdery. Mix with chilli powder, ground ginger, garlic powder and salt if you have them."], ["chilli", "Mix 1 teaspoon with a little salt and any ground ginger or garlic powder you have. It is hot, but not nutty."]],
  wheat: [["oats", "Skip the soaking. They are ready in about 8 minutes."]], oats: [["wheat", "Soak it for 2 hours, then simmer it for about 25 minutes."]],
  corngrits: [["maizeflour", "Use coarse cornmeal. Mix it with cold water before it goes into the pot."], ["crushedcorn", "Pound or blend it smaller first, or cook it for about an hour."]], crushedcorn: [["corngrits", "They need no soaking and cook in about 20 minutes."]],
  corned: [["beef", "Use mince. Fry it for about 10 minutes, until no pink is left."], ["tinnedfish", "Drain it well."], ["chicken", "Boil it until cooked through, then shred it."]], coconut: [["coconutmilk", "Use it in place of the water. You get the taste without the bits."]],
  freshfish: [["smokedfish", "Add it for the last 5 minutes and use less salt."], ["tinnedfish", "Drain it and add it for the last 5 minutes."], ["shrimp", "They need only 4 to 5 minutes, until pink all through."]],
  smokedfish: [["tinnedfish", "Drain it and stir it in gently at the end."], ["freshfish", "Season it, fry or grill it until it flakes, then add it at the end."], ["driedshrimp", "About 2 tablespoons."], ["koobi", "Use a small piece, rinsed, because it is very salty."], ["mushroom", "Fry them first until brown."]],
  driedshrimp: [["smokedfish", "Crumble in a small piece."], ["stockcube", "Use one cube and less salt."]],
  crab: [["shrimp", "Cook them for only 4 to 5 minutes, until pink all through."], ["freshfish", "Add it for the last 10 to 12 minutes."]],
  snails: [["mushroom", "Use 200 g more. They need no long boiling."]],
  tomato: [["tintomato", "One 400 g tin is about 4 tomatoes."], ["tomatopaste", "Use 2 tablespoons in a cup of water for every 4 tomatoes."], ["bellpepper", "Blend red ones with an extra onion."]],
  tomatopaste: [["tintomato", "Add half a tin and fry it down until thick."], ["tomato", "Add 2 extra and fry them longer, until dark."]],
  onion: [["springonion", "Use a good handful and fry it for less time."]],
  hotpepper: [["chilli", "Half a teaspoon is about one pepper. Add it little by little."], ["blackpepper", "Half a teaspoon gives some heat."]],
  chilli: [["hotpepper", "Use half of one, blended."]],
  ginger: [["groundginger", "Half a teaspoon for each thumb of fresh ginger."]], garlic: [["garlicpowder", "A quarter teaspoon for each clove."]],
  bellpepper: [["carrot", "Use one, grated. It keeps the sweetness."], ["tomato", "Add one or two extra."]],
  carrot: [["bellpepper", "Slice it thinly."], ["mixedveg", "Use a handful."]],
  palmoil: [["oil", "Add a spoon of tomato paste for colour. The taste will be lighter."], ["margarine", "Melt it on low heat so it doesn't burn."]],
  oil: [["palmoil", "It gives a red colour and a stronger taste. Keep the heat at medium."], ["margarine", "Melt it on low heat so it doesn't burn."]],
  margarine: [["oil", "The same amount."]],
  kontomire: [["spinach", "It is ready in 3 to 5 minutes. Squeeze out the water."], ["kale", "Take out the stems and boil it for about 10 minutes."], ["jute", "It will be more slippery."]],
  jute: [["spinach", "Add 4 or 5 chopped okro if you have them, to make it slippery."], ["okro", "Chop them finely and use about 300 g."], ["kontomire", "Boil it for at least 15 minutes first, or it will itch."]],
  okro: [["jute", "Chop the leaves very finely."]],
  gardenegg: [["aubergine", "One medium aubergine is about 3 garden eggs."], ["courgette", "It is softer and wetter, so cook it for less time."]],
  cabbage: [["kale", "Take out the stems and slice it thinly."], ["mixedveg", "Use about 500 g."]],
  agushi: [["pumpkinseed", "Grind the same amount of plain, unsalted seeds."], ["egg", "Beat 2 eggs, pour them over the sauce and let them set fully before you stir."]],
  groundnutpaste: [["groundnuts", "Blend plain roasted ones until oily and smooth."]],
  beans: [["tinnedbeans", "Drain them and skip the soaking and long boiling. Two tins is about 300 g dried."], ["otherbeans", "Soak them overnight, boil them hard for at least 10 minutes, then simmer until completely soft."]],
  waakyeleaf: [["bicarb", "Half a teaspoon in the bean water."]],
  yam: [["cocoyam", "Cook it until completely soft."], ["potato", "It cooks faster, in about 15 minutes."], ["sweetpotato", "It is sweeter and cooks faster."], ["plantain", "Unripe ones are best."], ["cassava", "Peel it and boil it until completely soft. Never eat it raw."]],
  plantain: [["sweetpotato", "Cut it a little thinner so it cooks through."], ["yam", "Fry it as chips. It won't be sweet."]],
  fufuflour: [["yam", "Boil it until very soft, then pound or mash it until stretchy."], ["semolina", "Stir it into boiling water until thick."], ["rice", "Overcook it, mash it and shape it into balls (omo tuo)."], ["potato", "Mash them until very smooth."], ["gari", "Stir it into hot water to make eba."]],
  corndough: [["maizeflour", "Use about 70 g for every 100 g of dough. Mix with warm water and leave overnight to turn sour, or add a squeeze of lemon."]],
  cassavadough: [["cassavaflour", "Use half the weight, mixed with a little water."], ["gari", "Soak 100 g in a little water until soft."]],
  tombrown: [["maizeflour", "Stir it in a dry pan on medium heat until light brown and nutty."]],
  palmnut: [["palmoil", "Use about 100 ml with 3 extra blended tomatoes, fried until thick, then add the water. It is a lighter, everyday version."]],
  maizeflour: [["milletflour", "The same amount."], ["semolina", "The same amount. It thickens faster."]],
  milletflour: [["maizeflour", "The same amount. The colour will be lighter."], ["couscous", "Prepare it as the packet says. It needs no steaming."]],
  akyeke: [["gari", "Sprinkle it with about the same amount of water, leave it for 10 minutes until soft, then steam it."], ["couscous", "Prepare it as the packet says. It won't taste sour."]],
  milk: [["evapmilk", "Mix it with the same amount of water."], ["milkpowder", "Whisk 4 tablespoons into a cup of water."]],
  yoghurt: [["milk", "Stir in a spoon of lemon juice and leave it for 10 minutes. It will be thinner."]],
  cassavaflour: [["fufuflour", "The same amount."], ["gari", "Grind a small handful as finely as you can."]],
  flour: [["cornstarch", "Use three quarters of the amount."]],
  evapmilk: [["milk", "The same amount."], ["milkpowder", "Whisk 4 tablespoons into a cup of water."]], milkpowder: [["evapmilk", "Use a small tin and leave out the same amount of water."], ["milk", "Use fresh milk in place of the water."]],
  condensed: [["sugar", "Stir in about half the weight until it dissolves."], ["honey", "Use about half the weight."]],
  yeast: [["bakingpowder", "Use 1 tablespoon and fry the batter straight away. It will be less chewy."]],
  sugar: [["honey", "Use about three quarters of the amount."]],
  nutmeg: [["cinnamon", "Half a teaspoon."]], dawadawa: [["miso", "One tablespoon, and use less salt."], ["stockcube", "One cube, and use less salt."]],
  blackpepper: [["chilli", "Just a pinch."]],
  lemon: [["vinegar", "One tablespoon."]], pineapple: [["orange", "Use the juice of two."]]
};
// What happens if you leave it out. Anything not listed here is something the dish needs.
const SKIP = {
  smokedfish: "Leave it out. The taste is milder, so season a little more.", driedshrimp: "Leave it out.", mushroom: "Leave them out.", snails: "Leave them out.", crab: "Leave it out.",
  tomatopaste: "Leave it out and fry the fresh tomatoes for longer.", onion: "Leave it out. The dish will be less sweet.", hotpepper: "Leave it out for a mild dish.", chilli: "Leave it out for a mild taste.",
  ginger: "Leave it out.", garlic: "Leave it out.", bellpepper: "Leave it out.", carrot: "Leave them out.", okro: "Leave it out.", agushi: "Leave it out. The stew will be thinner.",
  curry: "Leave it out.", thyme: "Leave it out.", bay: "Leave them out.", cloves: "Leave them out.", aniseed: "Leave it out.", nutmeg: "Leave it out.", blackpepper: "Leave it out.", dawadawa: "Leave it out and add a little more dried fish.",
  lemon: "Leave it out and rinse the fish with salted water.", pineapple: "Leave it out.", cassavaflour: "Use more of the main flour.", cassavadough: "Use only corn dough. It will be less stretchy.",
  waakyeleaf: "Leave them out. It tastes nearly the same but stays pale.", bicarb: "You only need this if you have no waakye leaves.", gari: "Leave it out.", groundnuts: "Leave them out.", gardenegg: "Leave it out."
};
// Where a dish breaks the general rule: skip = it can go after all, need = it can't, no = swaps that don't work here.
const GRILL_OIL = "Leave it out. Wipe the grill clean and turn the pieces often so they don't stick.", THREAD = "Cut it into short lengths and thread them on.";
const EXCEPT = {
  chichinga: { no: ["corned", "palmoil", "margarine", "carrot", "tomato"], skip: { oil: GRILL_OIL }, how: { springonion: THREAD, goat: "Use leg meat and slice it as thin as you can, because goat is tougher.", lamb: "Slice it thin and grill it the same way.",
    chicken: "Use boneless thigh. Grill it until there is no pink inside.", pork: "Use shoulder or loin. Grill it until there is no pink inside.", mushroom: "Leave them whole or in thick halves. They need about 8 minutes." } },
  domedo: { need: ["pork"], no: ["palmoil", "margarine", "carrot", "tomato"], skip: { oil: "Leave it out and use the fat from the pork." }, how: { beef: "Simmer it until tender, about an hour, before you grill it.", lamb: "Simmer it until tender, about an hour, before you grill it." } },
  "grilled-chicken": { need: ["chicken"], no: ["goat", "beef", "lamb", "freshfish", "mushroom", "palmoil", "margarine", "carrot", "tomato"], skip: { oil: GRILL_OIL }, how: { springonion: "Blend a good handful into the marinade.", guineafowl: "Steam it until tender first, about 45 minutes, then grill it for 20 minutes.", pork: "Use chops. Grill them until there is no pink inside." } },
  "guinea-fowl": { no: ["palmoil"], skip: { oil: GRILL_OIL }, how: { springonion: "Use a good handful, half in the marinade and half on top.", chicken: "Steam it for only 15 minutes, then grill it. It must be cooked through to the bone." } },
  "sausage-kebab": { need: ["sausage"], no: ["palmoil", "margarine", "carrot", "tomato"], skip: { oil: GRILL_OIL }, how: { springonion: THREAD } },
  "gizzard-kebab": { need: ["gizzard"], no: ["palmoil", "margarine", "carrot", "tomato"], skip: { oil: GRILL_OIL }, how: { springonion: THREAD, chicken: "Use boneless thigh in chunks. Skip the boiling and grill it for about 15 minutes, until there is no pink inside." } },
  jollof: { skip: { chicken: "Cook it without meat. Use water and a stock cube in place of the chicken stock." } },
  banku: { skip: { freshfish: "Eat the banku with okro stew or just the pepper.", oil: "Rub the fish with the spices only and oil the grill lightly." } },
  fufu: { no: ["mushroom"] },
  eba: { need: ["gari"], skip: { tomato: "Eat the eba with any soup or stew." } }, brukina: { no: ["maizeflour"], skip: { sugar: "Leave it out, or use honey." } }, "tom-brown": { skip: { sugar: "Leave it out, or use honey at the table." } },
  akyeke: { skip: { tomato: "Leave them out.", oil: "Grill the fish instead of frying it." }, no: ["margarine", "palmoil"] }, kwenkwen: { no: ["margarine"] },
  "tuo-zaafi": { no: ["couscous"], skip: { beef: "Make the stew without meat and use water for the stock.", tomato: "Serve only the ayoyo soup." } },
  "groundnut-soup": { skip: { chicken: "Make it without meat.", rice: "Skip the omo tuo. Serve with yam, fufu or banku." } },
  "red-red": { skip: { oil: "Bake or grill the plantain instead.", plantain: "Eat the beans with gari, rice or bread." }, no: ["margarine", "palmoil"] },
  aprapransa: { skip: { beans: "Leave them out." } },
  "palm-nut-soup": { no: ["palmoil"], skip: { beef: "Use only the fish." } },
  "okro-stew": { need: ["okro"], skip: { beef: "Use only the fish." } },
  "garden-egg-stew": { need: ["gardenegg"] },
  ademe: { skip: { tomato: "Leave them out. Many cooks do." } },
  mpotompoto: { skip: { tomato: "Leave them out. The broth will be lighter." } },
  "cabbage-stew": { skip: { beef: "Leave it out for a vegetable stew." } },
  kelewele: { skip: { oil: "Roast them in a hot oven (200°C) for about 25 minutes, turning once. They will be less crisp." }, no: ["margarine", "palmoil"] },
  bofrot: { no: ["palmoil", "cornstarch"] },
  "meat-pie": { no: ["cornstarch", "oil", "palmoil", "carrot"], skip: { bakingpowder: "Leave it out. The pastry will be a little crisper.", egg: "Brush the pies with milk instead.", tomato: "Leave it out.", oil: "Fry the filling in a little of the margarine." } },
  "fish-pie": { no: ["cornstarch", "oil", "palmoil", "shrimp"], skip: { egg: "Brush the pies with milk instead.", oil: "Fry the filling in a little of the margarine." }, how: { smokedfish: "Skip the steaming. Take out the bones, flake it and use less salt.", tinnedfish: "Skip the steaming. Drain it very well, or the pastry goes soggy." } },
  "sausage-rolls": { need: ["sausage"], no: ["cornstarch", "oil"], skip: { bakingpowder: "Leave it out. The pastry will be a little crisper.", egg: "Use a little more milk in the pastry and brush the tops with milk.", milk: "Use cold water." } },
  "ghana-chips": { no: ["palmoil", "cornstarch", "margarine"], skip: { sugar: "Leave it out and make savoury chips with onion and garlic.", bakingpowder: "Leave it out. They will be harder.", oil: "Bake them at 180°C for about 20 minutes, stirring once.", milk: "Use water." }, how: { oil: "Use about 80 ml." } },
  poloo: { need: ["coconut"], no: ["palmoil", "cornstarch", "margarine"], skip: { sugar: "Leave it out. The coconut is a little sweet already.", oil: "Bake them at 190°C for about 30 minutes." }, how: { oil: "Use about 40 ml." } },
  "rock-buns": { no: ["cornstarch", "oil"], how: { honey: "Use about three quarters of the amount and less milk." }, skip: { milk: "Use water." } },
  "sugar-bread": { no: ["cornstarch", "bakingpowder"], how: { oil: "Use about 50 ml." } },
  "spring-rolls": { no: ["palmoil", "margarine"], skip: { oil: "Brush them with any fat you have and bake at 200°C for about 20 minutes.", flour: "Seal them with beaten egg or thick corn starch paste.", cabbage: "Use more carrot and pepper." } },
  "plantain-eto": { how: { yam: "Boil and mash it the same way.", sweetpotato: "Boil and mash it the same way. It will be sweeter and softer.", oil: "The mash will be pale and milder." } },
  "yam-eto": { how: { plantain: "Boil and mash it the same way.", oil: "The mash will be pale and milder." }, no: ["cassava"] },
  "white-porridge": { skip: { sugar: "Leave it out, or use honey at the table." } }, "atadwe-milk": { need: ["rice"], skip: { sugar: "Leave it out. Tiger nuts are a little sweet already." } },
  abele: { no: ["palmoil", "oil"], skip: { margarine: "Leave it out. The lolly will be a little less chewy." } },
  koose: { no: ["tinnedbeans", "otherbeans", "margarine", "palmoil"] },
  tea: { no: ["palmoil"], skip: { sugar: "Leave it out.", egg: "Leave them out and spread the bread with margarine or groundnut paste.", evapmilk: "Drink it black.", oil: "Boil the eggs instead.", margarine: "Boil the eggs instead." } },
  oats: { skip: { sugar: "Leave it out. A ripe banana makes it sweet.", evapmilk: "Leave it out and use a little more water." } }, "wheat-porridge": { skip: { sugar: "Leave it out, or use honey at the table." } },
  "rice-porridge": { need: ["rice"], skip: { sugar: "Leave it out, or use honey at the table.", evapmilk: "Leave it out. It will be thinner in taste but still creamy." } },
  ekuegbemi: { skip: { sugar: "Leave it out, or use honey at the table." } }, oblayo: { skip: { sugar: "Leave it out, or use honey at the table." } },
  "hausa-koko": { no: ["couscous"], skip: { sugar: "Leave it out, or sweeten it at the table." } }, sobolo: { skip: { sugar: "Leave it out. It will be very sour." } }
};
// Deep-fried dough needs real frying oil even though margarine can stand in elsewhere in the same recipe.
const noSwap = (r, key, alt) => (EXCEPT[r.id]?.no || []).includes(alt) || (r.id === "bofrot" && key === "oil");

// Turn "goat meat or chicken, cut up" into ["goat", "chicken"].
function keysIn(text) {
  const out = [];
  for (const p of PANTRY) if (p.rx.test(text)) { text = text.replace(p.rx, " "); if (p.key) out.push(p.key); }
  return out;
}
// The same for what a person types, forgiving a slip such as "casava" or "onoin".
const WORDS = [...new Set(PANTRY.flatMap(p => p.label.toLowerCase().split(" ")).flatMap(w => [w, w.replace(/s$/, "")]).filter(w => w.length > 3 && !/^(fresh|dried|other|powder|leaves|paste|hot)$/.test(w)))];
function apart(a, b) { // how many letters differ
  if (a.length === b.length) for (let i = 1; i < a.length; i++) if (a.slice(0, i - 1) + a[i] + a[i - 1] + a.slice(i + 1) === b) return 1; // two letters swapped
  let row = [...Array(b.length + 1).keys()];
  for (let i = 1; i <= a.length; i++) { let prev = row; row = [i]; for (let j = 1; j <= b.length; j++) row[j] = Math.min(prev[j] + 1, row[j - 1] + 1, prev[j - 1] + (a[i - 1] !== b[j - 1])); }
  return row[b.length];
}
function readItem(text) {
  const keys = keysIn(text);
  if (keys.length || PANTRY[0].rx.test(text)) return keys;
  const fixed = text.toLowerCase().split(/\s+/).map(w => (w.length > 3 && WORDS.map(x => [apart(w, x), x]).filter(x => x[0] <= (w.length > 6 ? 2 : 1)).sort((a, b) => a[0] - b[0])[0]?.[1]) || w).join(" ");
  return keysIn(fixed);
}
const needs = r => r.needs || (r.needs = r.ing.map(i => ({ keys: keysIn(i[2]), optional: /optional|to serve|to sprinkle/.test(i[3] || "") })));

// Decide what to do about ingredient x of a dish when these things are in the kitchen.
function plan(r, x, kitchen) {
  const { keys, optional } = needs(r)[x], ex = EXCEPT[r.id] || {};
  if (!keys.length || keys.some(k => kitchen.has(k))) return { kind: "have" };
  const options = keys.flatMap(k => (SWAPS[k] || []).map(o => [...o])).filter(([a], i, all) => !keys.includes(a) && !noSwap(r, keys[0], a) && all.findIndex(o => o[0] === a) === i);
  options.forEach(o => { if (ex.how?.[o[0]]) o[1] = ex.how[o[0]]; });
  const mine = options.find(([a]) => kitchen.has(a));
  const skip = (ex.need || []).includes(keys[0]) ? null : ex.skip?.[keys[0]] || (optional ? "It is optional, so leave it out." : SKIP[keys[0]]);
  if (mine && !optional) return { kind: "swap", alt: mine[0], how: mine[1] };
  return { kind: skip ? "skip" : "need", how: skip, options: options.slice(0, 3) };
}

// Sort every dish by how well it fits the kitchen.
function whatFits(kitchen) {
  return RECIPES.map(r => {
    const all = needs(r).map((n, x) => ({ ...n, x, ...plan(r, x, kitchen) })).filter(n => n.keys.length && !(n.optional && n.kind !== "have"));
    const got = all.filter(n => n.kind === "have" || n.kind === "swap"), of = k => all.filter(n => n.kind === k);
    return { r, share: got.length / all.length, got: got.length, swap: of("swap"), skip: of("skip"), buy: of("need") };
  }).filter(f => f.got > 1).sort((a, b) => a.buy.length - b.buy.length || b.share - a.share);
}

/* ---------- a dish of your own, built from what is there ---------- */
const POT = { // [amount for four, unit, minutes to cook, how]
  meat: { chicken: [800, "g", 25], goat: [700, "g", 60], beef: [600, "g", 40], lamb: [700, "g", 50], pork: [600, "g", 40], guineafowl: [800, "g", 50], gizzard: [500, "g", 40], sausage: [400, "g", 15] },
  firm: { carrot: [2, "", 6], bellpepper: [1, "", 5], gardenegg: [6, "", 12], aubergine: [2, "", 12], mixedveg: [200, "g", 7] },
  soft: { cabbage: [0.5, "", 9], okro: [250, "g", 8], kale: [250, "g", 9], mushroom: [250, "g", 7], courgette: [2, "", 7], kontomire: [400, "g", 5], jute: [300, "g", 8], spinach: [400, "g", 4] },
  late: { smokedfish: [200, "g", 5], tinnedfish: [2, "tins", 5], corned: [1, "tin", 5] },
  side: {
    rice: [400, "g", 18, "Wash the rice. Add salted water to about a finger's width above it, boil, then cover on the lowest heat until soft."],
    yam: [1, "kg", 20, "Peel it, cut it into thick slices and boil in salted water until a knife goes in easily."],
    plantain: [4, "", 20, "Cut off the ends, slit the skins and boil until soft. Ripe ones can be fried or grilled instead."],
    cocoyam: [1, "kg", 25, "Peel and boil in salted water until completely soft. Undercooked cocoyam itches."],
    potato: [1, "kg", 18, "Peel, cut into chunks and boil in salted water until soft."], sweetpotato: [1, "kg", 15, "Peel, cut into chunks and boil in salted water until soft."],
    cassava: [1, "kg", 30, "Peel it well, cut it up and boil until completely soft. Throw the water away. Never eat cassava raw."],
    pasta: [400, "g", 10, "Boil in plenty of salted water until just soft, then drain."], couscous: [300, "g", 6, "Pour over the same volume of boiling salted water, cover, wait, then fluff with a fork."],
    gari: [250, "g", 0, "Stir it into hot water until thick for eba, or sprinkle it over the stew."], bread: [1, "loaf", 0, "Slice it and warm it."]
  }
};
function ownDish(kitchen) {
  const has = k => kitchen.has(k), first = (g, n = 1) => Object.keys(POT[g]).filter(has).slice(0, n);
  const [meat] = first("meat"), firm = first("firm", 2), soft = first("soft", 2), [side] = first("side");
  const fish = !meat && has("freshfish"), [late] = meat || fish ? [] : first("late"), bean = ["tinnedbeans", "beans", "otherbeans"].find(has), useBean = !meat && !fish && bean;
  const egg = has("egg") && !meat && !fish, veg = [...firm, ...soft], nut = has("groundnutpaste"), coco = !nut && has("coconutmilk");
  const red = ["tomato", "tintomato", "tomatopaste"].filter(has).slice(0, 3), onion = ["onion", "springonion"].find(has), fat = ["palmoil", "oil", "margarine"].find(has);
  const main = [meat, fish && "freshfish", useBean, late, egg && "egg"].filter(Boolean);
  if (!main.length && !veg.length || !red.length && !onion && !nut && !coco) return null;

  const ing = [], steps = [], low = k => NAME[k].replace(/^fresh fish$/, "fish");
  const add = (k, n, u, note) => ing.push([n, u, NAME[k], note]), list = a => a.length < 2 ? a.join("") : a.slice(0, -1).join(", ") + " and " + a[a.length - 1];
  const spice = [["hotpepper", 1, ""], ["ginger", 1, "thumb"], ["garlic", 3, "cloves"]].filter(s => has(s[0]));
  const dry = [["curry", 1, "tsp"], ["thyme", 1, "tsp"], ["bay", 2, ""], ["driedshrimp", 1, "tbsp"], ["stockcube", 1, ""]].filter(s => has(s[0]));
  if (!spice.some(s => s[0] === "hotpepper") && has("chilli")) dry.unshift(["chilli", 0.5, "tsp"]);

  if (meat) { const [n, u, m] = POT.meat[meat]; add(meat, n, u);
    steps.push([`Cook the ${low(meat)}`, `Cut it up, season with salt${onion ? " and a little onion" : ""}, cover with water and simmer until tender${!["goat", "beef", "lamb"].includes(meat) ? " and cooked through, with no pink inside" : ""}. Keep the stock.`, m]); }
  if (useBean === "tinnedbeans") add(bean, 2, "tins"); else if (useBean) { add(bean, 300, "g", "soaked overnight");
    steps.push(["Boil the beans", "Drain the soaked beans and cover them with fresh water. Boil hard for the first 10 minutes, then simmer until completely soft.", 60]); }
  if (kitchen.has("kontomire") && soft.includes("kontomire")) steps.push(["Boil the kontomire", "Wash it, cut out the thick stems and boil until completely soft, then drain and chop it. Half-cooked kontomire itches.", 15]);
  if (side) { const [n, u, m, how] = POT.side[side]; if (m) steps.push([`Start the ${low(side)}`, how, m]); }
  if (egg && main.length > 1) steps.push(["Boil the eggs", "Boil them until hard, cool them in cold water and peel them.", 10]);

  if (onion) add(onion, 2, ""); if (fat) add(fat, 80, "ml");
  red.forEach(k => add(k, { tomato: 4, tintomato: 1, tomatopaste: 2 }[k], { tomato: "", tintomato: "tin", tomatopaste: "tbsp" }[k]));
  [...spice, ...dry].forEach(s => add(...s));
  if (onion || fat) steps.push([fat ? onion ? "Fry the onions" : "Warm the oil" : "Soften the onions", fat ? `Warm the ${low(fat)} on medium heat.${onion ? " Slice the onions and fry them until soft." : ""}${red.includes("tomatopaste") ? " Stir in the tomato paste until it darkens." : ""}` : `Slice them and cook in a small cup of water until soft.${red.includes("tomatopaste") ? " Stir in the tomato paste." : ""}`, onion ? 7 : 2]);
  const wet = red.filter(k => k !== "tomatopaste");
  if (wet.length || spice.length || dry.length) steps.push(["Make the sauce", `${wet.length || spice.length ? `Blend or chop the ${list([...wet, ...spice.map(s => s[0])].map(low))} and add to the pot.` : ""}${dry.length ? ` Add the ${list(dry.map(s => low(s[0])))}.` : ""} Cook until the raw smell is gone${fat && wet.length ? " and the oil starts to rise" : ""}.`.trim(), wet.length ? 14 : 5]);
  if (!onion && !fat && red.includes("tomatopaste")) steps.push(["Cook the tomato paste", "Stir it in the pot with half a cup of water and cook until it is dark and no longer sharp.", 6]);
  if (!fat) steps.push(["Add the liquid", "Pour in about 1 litre of hot water or stock and bring it to a boil.", 6]);
  if (nut) { add("groundnutpaste", 150, "g", "no sugar"); steps.push(["Add the groundnut paste", "Stir it smooth with two ladles of hot stock or water, pour it in and cook on low heat. Stir often, because it catches.", 15]); }
  if (coco) { add("coconutmilk", 1, "tin"); steps.push(["Add the coconut milk", "Pour it in and let it bubble gently.", 5]); }
  if (meat || useBean) steps.push([`Add the ${meat ? low(meat) : "beans"}`, `Put ${meat ? "it" : "them"} in the sauce with a ladle of ${meat ? "the stock" : "water"} and simmer.`, 8]);
  const vegStep = (ks, g) => { ks.forEach(k => add(k, POT[g][k][0], POT[g][k][1])); if (ks.length) steps.push([`Add the ${list(ks.map(low))}`, `Wash and cut ${ks.length > 1 ? "them" : "into"} ${ks.length > 1 ? "into " : ""}small pieces. Stir in${fat ? "" : " with a little water"} and cook until tender.`, Math.max(...ks.map(k => POT[g][k][2]))]); };
  vegStep(firm, "firm"); vegStep(soft, "soft");
  if (fish) { add("freshfish", 800, "g"); steps.push(["Cook the fish", "Season the pieces, lay them in the sauce and cover. Don't stir. It is ready when it is white all through and flakes easily.", 12]); }
  if (late) { add(late, ...POT.late[late].slice(0, 2)); steps.push([`Add the ${low(late)}`, "Fold it in gently and warm it through. Taste before you add salt.", 5]); }
  if (egg) { add("egg", 4, ""); if (main.length === 1) steps.push(["Add the eggs", "Beat them, pour them over the sauce and leave them to set before you stir. Cook until no runny egg is left.", 5]); }
  if (side) add(side, ...POT.side[side].slice(0, 2));
  ing.push([null, "", "salt"]);
  steps.push(["Taste and serve", `Taste for salt.${egg && main.length > 1 ? " Put the boiled eggs on top." : ""}${side ? POT.side[side][2] ? ` Serve with the ${low(side)}.` : ` ${POT.side[side][3]}` : " Serve with any rice, yam or bread you can find."}`]);

  const veg1 = [...soft, ...firm], star = main.filter(k => k !== "egg" || main.length === 1)[0];
  const stars = (star ? [...veg1.slice(0, 1), star] : veg1.slice(0, 2)).map(k => low(k).replace(/^(black-eyed|tinned|other dried) beans$/, "bean").replace(/ meat$| or .*$/, "").replace(/^(egg|garden egg|carrot|mushroom)s$/, "$1"));
  const kind = fat ? "stew" : "soup", title = `${list(stars)} ${nut ? "groundnut " : coco ? "coconut " : ""}${kind}`;
  const time = steps.reduce((a, s) => a + (s[2] || 0), 0);
  return { id: "mine", own: true, name: title.trim().replace(/^./, c => c.toUpperCase()), local: side ? `With ${low(side)}` : "From your kitchen", cat: "", region: "Your kitchen", serves: 4, prep: 15, cook: time, level: "Easy", wait: useBean && useBean !== "tinnedbeans" ? "overnight to soak the beans" : "", find: "",
    about: "Put together from the things you ticked. Treat it as a starting point and taste as you go.", ing, steps, tips: ["If it looks dry, add a splash of stock or water. If it is thin, leave the lid off for a few minutes.", "Change your ingredients and this dish changes with them."],
    allergy: "This dish is built from your own list, so check each item and its label.", pics: [], vids: [] };
}
