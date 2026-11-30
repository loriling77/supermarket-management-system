import { Tag } from "lucide-react";
import dairy from "../assets/products/milk.webp";
import bakery from "../assets/products/bread.webp";
import produce from "../assets/products/tomatoes.webp";
import pantry from "../assets/products/rice.webp";
import fruit from "../assets/products/apples.webp";
import vegetables from "../assets/products/broccoli.webp";
import RecordActions from "./RecordActions";
import type { Category } from '../types/types'
import "../styles/productMenu.css";

const categoryCovers = new Map([
    ["dairy", dairy], ["bakery", bakery], ["produce", produce], ["pantry", pantry],
    ["fruit", fruit], ["fruits", fruit], ["vegetables", vegetables],
]);

interface CategoryMenuProps {
    categories: Category[]
    onSelectCategory: (category: Category) => void
    onDeleteCategory: (id: number) => Promise<void>;
    search: string
}

export default function CategoryMenu({ categories, onSelectCategory, onDeleteCategory, search }: CategoryMenuProps) {
    const filteredCategories = categories.filter(
        category => category.categoryName
            .toLowerCase()
            .includes(search.trim().toLowerCase()))

    return (
        <div className="product-menu-container">
            <div className="product-menu">
                <div className="product-menu-header">
                    <h2>Category list</h2>
                    <p>{filteredCategories.length} {filteredCategories.length === 1 ? "category" : "categories"}</p>
                </div>
                {filteredCategories.length === 0 && <p>No categories found</p>}
                <ul className="category-directory">
                    {filteredCategories.map(category => {
                        const cover = categoryCovers.get(category.categoryName.trim().toLowerCase());
                        return (
                            <li key={category.id}>
                                <div className="category-cover" aria-hidden="true">
                                    {cover ? <img src={cover} alt="" loading="lazy" /> : <Tag size={32} />}
                                </div>
                                <div className="category-summary">
                                    <h3>{category.categoryName}</h3>
                                    <p>{category.detail}</p>
                                    <RecordActions name={category.categoryName}
                                        onUpdate={() => onSelectCategory(category)}
                                        onDelete={() => onDeleteCategory(category.id)} />
                                </div>
                            </li>
                        );
                    })}
                </ul>
            </div>
        </div>
    );
}
