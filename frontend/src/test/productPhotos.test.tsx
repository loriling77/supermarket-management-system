import { fireEvent, render, screen, within } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import UserOrderMenu from "../components/userOrderMenu";
import ProductMenu from "../components/productMenu";
import ShoppingList from "../components/shoppingList";
import { getProducts } from "../api/productApi";
import { addProductToCart } from "../utils/cart";
import type { Product } from "../types/types";

vi.mock("../api/productApi", () => ({ getProducts: vi.fn() }));

it("uses matching catalogue and cart photos for recognised and new products", async () => {
    const products: Product[] = ["Whole Milk (1 litre)", "Bread", "Market special"].map((productName, id) => ({
        id, productName, price: 2, count: 3, manufactureId: 1, categoryId: 1,
    }));
    products.push({ ...products[0], id: 4, productName: "Local milk", imageVersion: "photo-version" });
    vi.mocked(getProducts).mockResolvedValue(products);
    const onAdd = vi.fn(() => true);
    const cart = products.flatMap(product => addProductToCart([], product, 1));
    render(<>
        <UserOrderMenu search="" cart={cart} onAddToCart={onAdd} />
        <ProductMenu products={products} search="" onSelectProduct={vi.fn()} onDeleteProduct={vi.fn()} />
        <ShoppingList cart={cart} paying={false} onRemove={vi.fn()} onPay={vi.fn()} />
    </>);

    await screen.findByRole("heading", { name: products[0].productName });
    const cards = within(screen.getByRole("list", { name: "Products" })).getAllByRole("listitem");
    const items = within(screen.getByRole("list", { name: "Cart items" })).getAllByRole("listitem");
    const sources = cards.map(card => card.querySelector("img")?.getAttribute("src"));
    expect(sources[0]).toContain("milk");
    expect(sources[1]).toContain("bread");
    expect(sources[2]).toContain("grocery-tote");
    expect(sources[3]).toBe("/api/product/4/image?v=photo-version");
    expect(screen.getByRole("cell", { name: "Local milk" }).querySelector("img")).toHaveAttribute("src", sources[3]);
    expect(items.map(item => item.querySelector("img")?.getAttribute("src"))).toEqual(sources);

    fireEvent.click(within(cards[0]).getByRole("button", { name: "Add Whole Milk (1 litre) to cart" }));
    expect(onAdd).toHaveBeenCalledWith(products[0], 1);
});
