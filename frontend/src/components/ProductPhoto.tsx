import milk from "../assets/products/milk.webp";
import bread from "../assets/products/bread.webp";
import eggs from "../assets/products/eggs.webp";
import tomatoes from "../assets/products/tomatoes.webp";
import bananas from "../assets/products/bananas.webp";
import broccoli from "../assets/products/broccoli.webp";
import apples from "../assets/products/apples.webp";
import rice from "../assets/products/rice.webp";
import cheese from "../assets/products/cheese.webp";
import oranges from "../assets/products/oranges.webp";
import carrots from "../assets/products/carrots.webp";
import potatoes from "../assets/products/potatoes.webp";
import groceryBag from "../assets/grocery-tote.webp";

const photos: [RegExp, string][] = [
    [/(?:^|\s)(?:milk)$/i, milk],
    [/(?:^|\s)(?:bread|loaf|sourdough)$/i, bread],
    [/(?:^|\s)(?:eggs?)$/i, eggs],
    [/(?:^|\s)(?:tomato(?:es)?)$/i, tomatoes],
    [/(?:^|\s)(?:bananas?)$/i, bananas],
    [/(?:^|\s)(?:broccoli)$/i, broccoli],
    [/(?:^|\s)(?:apples?)$/i, apples],
    [/(?:^|\s)(?:rice)$/i, rice],
    [/(?:^|\s)(?:cheese|cheddar)$/i, cheese],
    [/(?:^|\s)(?:oranges?)$/i, oranges],
    [/(?:^|\s)(?:carrots?)$/i, carrots],
    [/(?:^|\s)(?:potato(?:es)?)$/i, potatoes],
];

export default function ProductPhoto({ name, id, version }: { name: string; id: number; version?: string | null }) {
    // Ignore trailing package sizes such as "Milk (1 litre)" or "Apples 500g".
    const baseName = name.replace(/\s*\(?\d[\d\s.,x×]*(?:kg|g|ml|l|litres?|liters?|pack|pcs)?\)?$/i, "").trim();
    const source = version ? `/api/product/${id}/image?v=${version}` : photos.find(([pattern]) => pattern.test(baseName))?.[1] ?? groceryBag;
    return <img className="product-photo" src={source} alt="" width={382} height={339} loading="lazy" />;
}
