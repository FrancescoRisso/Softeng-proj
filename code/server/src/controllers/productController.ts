import ProductDAO from "../dao/productDAO";
import { Product, Category } from "../components/product";
import {
    ProductAlreadyExistsError,
    ProductSoldError,
    EmptyProductStockError,
    LowProductStockError,
    ProductNotFoundError
} from "../errors/productError";

/**
 * Represents a controller for managing products.
 * All methods of this class must interact with the corresponding DAO class to retrieve or store data.
 */
class ProductController {
    private dao: ProductDAO

    constructor() {
        this.dao = new ProductDAO
    }

    /**
     * Registers a new product concept (model, with quantity defining the number of units available) in the database.
     * @param model The unique model of the product.
     * @param category The category of the product.
     * @param quantity The number of units of the new product.
     * @param details The optional details of the product.
     * @param sellingPrice The price at which one unit of the product is sold.
     * @param arrivalDate The optional date in which the product arrived.
     * @returns A Promise that resolves to nothing.
     */
    async registerProducts(model: string, category: string, quantity: number, details: string | null, sellingPrice: number, arrivalDate: string | null): Promise<void> {
        // Validate the category
        if (!Object.values(Category).includes(category as Category)) {
            throw new Error("Invalid category");
        }
        // Validate the quantity
        if (quantity <= 0) {
            throw new Error("Quantity cannot be negative or zero");
        }
        // Validate the selling price
        if (sellingPrice <= 0) {
            throw new Error("Selling price cannot be negative or zero");
        }
        // Validate the arrival date
        if (arrivalDate) {
            const today = new Date().toISOString().split("T")[0];
            if (arrivalDate > today) {
                throw new Error("Arrival date cannot be in the future");
            }
        }
        const product = new Product(sellingPrice, model, category as Category, arrivalDate, details, quantity);
        await this.dao.registerProduct(product);
     }

    /**
     * Increases the available quantity of a product through the addition of new units.
     * @param model The model of the product to increase.
     * @param newQuantity The number of product units to add. This number must be added to the existing quantity, it is not a new total.
     * @param changeDate The optional date in which the change occurred.
     * @returns A Promise that resolves to the new available quantity of the product.
     */
    async changeProductQuantity(model: string, newQuantity: number, changeDate: string | null): Promise<number> {
        if (changeDate) {
            const today = new Date().toISOString().split("T")[0];
            if (changeDate > today) {
                return Promise.reject(new Error("Change date cannot be in the future"));
            }
        }

        try {
            const currentProduct = await this.dao.getProductByModel(model);
            if (!currentProduct) {
                return Promise.reject(new Error("Product does not exist"));
            }

            const newTotalQuantity = currentProduct.quantity + newQuantity;
            await this.dao.changeProductQuantity(model, newQuantity);
            return newTotalQuantity;
        } catch (error) {
            return Promise.reject(error);
        }
     }

    /**
     * Decreases the available quantity of a product through the sale of units.
     * @param model The model of the product to sell
     * @param quantity The number of product units that were sold.
     * @param sellingDate The optional date in which the sale occurred.
     * @returns A Promise that resolves to the new available quantity of the product.
     */
    async sellProduct(model: string, quantity: number, sellingDate: string | null): Promise<number> {
        // Validate the date
        if (sellingDate) {
            const today = new Date().toISOString().split("T")[0];
            if (sellingDate > today) {
                return Promise.reject(new Error("Change date cannot be in the future"));
            }
        }

        // Retrieve the product from the DAO
        const product = await this.dao.getProductByModel(model);
        if (!product) {
            //throw new Error(`Product with model ${model} not found.`);
            throw new ProductNotFoundError();
        }

        // Check if the stock over 0
        if (product.quantity <= 0) {
            throw new EmptyProductStockError();
        }

        // Check if the stock is sufficient
        if (product.quantity < quantity) {
            throw new LowProductStockError();
        }

        // Decrease the quantity and update the product in the DAO
        await this.dao.sellProduct(model, quantity);

        return product.quantity - quantity;
     }

    /**
     * Returns all products in the database, with the option to filter them by category or model.
     * @param grouping An optional parameter. If present, it can be either "category" or "model".
     * @param category An optional parameter. It can only be present if grouping is equal to "category" (in which case it must be present) and, when present, it must be one of "Smartphone", "Laptop", "Appliance".
     * @param model An optional parameter. It can only be present if grouping is equal to "model" (in which case it must be present and not empty).
     * @returns A Promise that resolves to an array of Product objects.
     */
    async getProducts(grouping: string | null, category: string | null, model: string | null): Promise<Product[]> {
        if (grouping && grouping !== 'category' && grouping !== 'model') {
            return Promise.reject(new Error('Invalid grouping parameter'));
        }

        if (grouping === "category" && category && !Object.values(Category).includes(category as Category)) {
            throw new Error("Invalid category parameter. It must be one of 'Smartphone', 'Laptop', 'Appliance'.");
        }

        if (grouping === "model" && (!model || model.trim() === "")) {
            throw new Error("Invalid model parameter. It must be a non-empty string.");
        }

        let products: Product[];
        if (grouping === "category") {
            products = await this.dao.getProducts(grouping, category, null);
        } else if (grouping === "model") {
            products = await this.dao.getProducts(grouping, null, model);
        } else {
            products = await this.dao.getProducts();
        }

        return products;
     }

    /**
     * Returns all available products (with a quantity above 0) in the database, with the option to filter them by category or model.
     * @param grouping An optional parameter. If present, it can be either "category" or "model".
     * @param category An optional parameter. It can only be present if grouping is equal to "category" (in which case it must be present) and, when present, it must be one of "Smartphone", "Laptop", "Appliance".
     * @param model An optional parameter. It can only be present if grouping is equal to "model" (in which case it must be present and not empty).
     * @returns A Promise that resolves to an array of Product objects.
     */
    async getAvailableProducts(grouping: string | null, category: string | null, model: string | null): Promise<Product[]> {
        // Validate the grouping parameter
        if (grouping && grouping !== "category" && grouping !== "model") {
            throw new Error("Invalid grouping parameter. It must be either 'category' or 'model'.");
        }

        // Validate the category parameter if grouping is "category"
        if (grouping === "category" && category && !Object.values(Category).includes(category as Category)) {
            throw new Error("Invalid category parameter. It must be one of 'Smartphone', 'Laptop', 'Appliance'.");
        }

        // Validate the model parameter if grouping is "model"
        if (grouping === "model" && (!model || model.trim() === "")) {
            throw new Error("Invalid model parameter. It must be a non-empty string.");
        }

        let products: Product[];
        if (grouping === "category") {
            products = await this.dao.getAvailableProducts(grouping, category, null);
        } else if (grouping === "model") {
            products = await this.dao.getAvailableProducts(grouping, null, model);
        } else {
            products = await this.dao.getAvailableProducts();
        }

        // Return the filtered products
        return products;
     }

    /**
     * Deletes all products.
     * @returns A Promise that resolves to `true` if all products have been successfully deleted.
     */
    async deleteAllProducts(): Promise<boolean> {
        try {
            await this.dao.deleteAllProducts();
            return true;
        } catch (error) {
            return Promise.reject(error);
        }
     }


    /**
     * Deletes one product, identified by its model
     * @param model The model of the product to delete
     * @returns A Promise that resolves to `true` if the product has been successfully deleted.
     */
    async deleteProduct(model: string): Promise<boolean> {
        try {
            await this.dao.deleteProduct(model);
            return true;
        } catch (error) {
            //throw new Error("An unexpected error occurred while deleting the product");
            throw error;
        }
     }

}

export default ProductController;
