/**
 * A class that implements the interaction with the database for all product-related operations.
 * You are free to implement any method you need here, as long as the requirements are satisfied.
 */

import db from "../db/db";
import {
    ProductAlreadyExistsError,
    ProductSoldError,
    EmptyProductStockError,
    LowProductStockError
} from "../errors/productError";
import { Product } from "../components/product";

class ProductDAO {

    /**
     * Registers a new product in the database.
     * @param product The product to register
     * @returns A Promise that resolves on successful registration or rejects with an error
     */
    async registerProduct(product: Product): Promise<void> {
        return new Promise<void>((resolve, reject) => {
            db.get("SELECT model FROM products WHERE model = ?", [product.model], async (err, res) => {
                if (err) reject(err);
                if (res) reject(new ProductAlreadyExistsError());
                else {
                    await db.run("INSERT INTO products (sellingPrice, model, category, arrivalDate, details, quantity) VALUES (?, ?, ?, ?, ?, ?)",
                        [product.sellingPrice, product.model, product.category, product.arrivalDate, product.details, product.quantity],
                        (error) => error ? reject(error) : resolve());
                }
            });
        });
    }

    /**
     * Changes the quantity of an existing product.
     * @param model The model of the product
     * @param quantity The new quantity
     * @returns A Promise that resolves on successful update or rejects with an error
     */
    async changeProductQuantity(model: string, quantity: number): Promise<void> {
        return new Promise<void>((resolve, reject) => {
            db.run("UPDATE products SET quantity = quantity + ? WHERE model = ?", [quantity, model], (err) => {
                if (err) reject(err);
                resolve();
            });
        });
    }

    /**
     * Sells a specified quantity of a product.
     * @param model The model of the product
     * @param quantity The quantity to sell
     * @returns A Promise that resolves on successful sale or rejects with an error
     */
    async sellProduct(model: string, quantity: number): Promise<void> {
        return new Promise<void>((resolve, reject) => {
            db.get("SELECT quantity FROM products WHERE model = ?", [model], async (err, res:any) => {
                if (err) reject(err);
                else if (!res || res.quantity < quantity) reject(new LowProductStockError());
                else {
                    const newQuantity = res.quantity - quantity;
                    await db.run("UPDATE products SET quantity = ? WHERE model = ?", [newQuantity, model],
                        (error) => error ? reject(error) : resolve());
                }
            });
        });
    }

    /**
     * Retrieves all products from the database.
     * @returns A Promise that resolves to an array of Products or rejects with an error
     */
    /*
    async getProducts(): Promise<Product[]> {
        return new Promise<Product[]>((resolve, reject) => {
            db.all("SELECT * FROM products", (err, rows:any[]) => {
                if (err) reject(err);
                else resolve(rows.map(row => new Product(row.sellingPrice, row.model, row.category, row.arrivalDate, row.details, row.quantity)));
            });
        });
    }
    */

    /**
     * Retrieves all available products (quantity > 0) from the database.
     * @returns A Promise that resolves to an array of Products or rejects with an error
     */
    /*
    async getAvailableProducts(): Promise<Product[]> {
        return new Promise<Product[]>((resolve, reject) => {
            db.all("SELECT * FROM products WHERE quantity > 0", (err, rows:any[]) => {
                if (err) reject(err);
                else resolve(rows.map(row => new Product(row.sellingPrice, row.model, row.category, row.arrivalDate, row.details, row.quantity)));
            });
        });
    }
    */

    /**
     * Retrieves all products from the database.
     * @returns A Promise that resolves to an array of Products or rejects with an error
     */
    async getProducts(grouping?: string, category?: string, model?: string): Promise<Product[]> {
        let query = "SELECT * FROM products";
        if (grouping === 'category' && category) {
            query += ` WHERE category = '${category}'`;
        } else if (grouping === 'model' && model) {
            query += ` WHERE model = '${model}'`;
        }
        return new Promise<Product[]>((resolve, reject) => {
            db.all(query, (err, rows: any[]) => {
                if (err) reject(err);
                else resolve(rows.map(row => new Product(row.sellingPrice, row.model, row.category, row.arrivalDate, row.details, row.quantity)));
            });
        });
    }
    
    /**
     * Retrieves all available products (quantity > 0) from the database.
     * @returns A Promise that resolves to an array of Products or rejects with an error
     */
    async getAvailableProducts(grouping?: string, category?: string, model?: string): Promise<Product[]> {
        let query = "SELECT * FROM products WHERE quantity > 0";
        if (grouping === 'category' && category) {
            query += ` AND category = '${category}'`;
        } else if (grouping === 'model' && model) {
            query += ` AND model = '${model}'`;
        }
        return new Promise<Product[]>((resolve, reject) => {
            db.all(query, (err, rows: any[]) => {
                if (err) reject(err);
                else resolve(rows.map(row => new Product(row.sellingPrice, row.model, row.category, row.arrivalDate, row.details, row.quantity)));
            });
        });
    }

    /**
     * Deletes all products from the database.
     * @returns A Promise that resolves on successful deletion or rejects with an error
     */
    async deleteAllProducts(): Promise<void> {
        return new Promise<void>((resolve, reject) => {
            db.run("DELETE FROM products", (err) => {
                if (err) reject(err);
                resolve();
            });
        });
    }

    /**
     * Deletes a product by model from the database.
     * @param model The model of the product to delete
     * @returns A Promise that resolves on successful deletion or rejects with an error
     */
    async deleteProduct(model: string): Promise<void> {
        return new Promise<void>((resolve, reject) => {
            db.run("DELETE FROM products WHERE model = ?", [model], (err) => {
                if (err) reject(err);
                resolve();
            });
        });
    }
}

export default ProductDAO;