import "../styles/productMenu.css";
import { useEffect, useState } from "react";
import ProductPhoto from "./ProductPhoto";
import { Plus } from "lucide-react";
import { getProducts } from "../api/productApi";
import type { Product, CartItem } from "../types/types";

interface UserOrderMenuProps {
    search: string;
    onAddToCart: (product: Product, quantity: number) => boolean;
    cart: CartItem[];
    disabled?: boolean;
}

export default function UserOrderMenu({
    search, onAddToCart, cart, disabled = false
}: UserOrderMenuProps) {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [quantities, setQuantities] = useState<Record<number, string>>({});
    const [rowErrors, setRowErrors] = useState<Record<number, string>>({});

    useEffect(() => {
        let active = true;
        const load = async () => {
            try {
                const data = await getProducts();
                if (active) {
                    setProducts(data);
                    setQuantities({});
                    setRowErrors({});
                }
            } catch {
                if (active) setError("Unable to load products.");
            } finally {
                if (active) setLoading(false);
            }
        };
        void load();
        return () => { active = false; };
    }, []);

    const filteredProducts = products.filter(product =>
        product.productName.toLowerCase().includes(search.trim().toLowerCase())
    );

    const addToCart = (product: Product, availableStock: number) => {
        const quantity = Number(quantities[product.id] ?? "1");
        let message = "";
        if (!Number.isSafeInteger(quantity) || quantity <= 0) {
            message = "Enter a positive whole number.";
        } else if (quantity > availableStock) {
            message = `Only ${availableStock} available to add.`;
        } else if (!onAddToCart(product, quantity)) {
            message = "Unable to add this quantity. Check the available stock.";
        }
        setRowErrors(previous => ({ ...previous, [product.id]: message }));
        if (!message) {
            setQuantities(previous => ({ ...previous, [product.id]: "1" }));
        }
    };

    return (
        <div className="shop-results">
            <div className="product-menu-header">
                <h2>Products</h2>
                <p role="status">{loading ? "Loading products…" : `${filteredProducts.length} products`}</p>
            </div>
            {error && <p role="alert">{error}</p>}
            {!loading && !error && filteredProducts.length === 0 && <p>No products found.</p>}
            <ul className="shop-grid" aria-label="Products">
                {filteredProducts.map(product => {
                    const reserved = cart.find(item => item.productId === product.id)?.quantity ?? 0;
                    const available = Math.max(0, product.count - reserved);
                    const unavailable = disabled || available === 0;
                    const errorId = `quantity-error-${product.id}`;
                    return (
                        <li className="shop-card" key={product.id}>
                            <ProductPhoto id={product.id} version={product.imageVersion} name={product.productName} />
                            <div className="shop-card-details">
                                <h3>{product.productName}</h3>
                                <strong className="shop-price">£{product.price.toFixed(2)}</strong>
                                <span className="shop-stock">{available ? `${available} available` : "Sold out"}</span>
                                <div className="shop-card-actions">
                                    <input
                                        className="user-order-quantity"
                                        type="number" min={1} max={available} step={1}
                                        aria-label={`Quantity for ${product.productName}`}
                                        aria-invalid={Boolean(rowErrors[product.id])}
                                        aria-describedby={rowErrors[product.id] ? errorId : undefined}
                                        value={quantities[product.id] ?? "1"}
                                        disabled={unavailable}
                                        onChange={event => {
                                            setQuantities(previous => ({ ...previous, [product.id]: event.target.value }));
                                            setRowErrors(previous => ({ ...previous, [product.id]: "" }));
                                        }}
                                    />
                                    <button type="button" className="user-order-add-button"
                                        aria-label={`Add ${product.productName} to cart`}
                                        disabled={unavailable}
                                        onClick={() => addToCart(product, available)}>
                                        <Plus size={15} aria-hidden="true" /> Add
                                    </button>
                                </div>
                                {rowErrors[product.id] && (
                                    <small id={errorId} className="user-order-quantity-error" role="alert">
                                        {rowErrors[product.id]}
                                    </small>
                                )}
                            </div>
                        </li>
                    );
                })}
            </ul>
        </div>
    );
}
