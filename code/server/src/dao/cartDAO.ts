import db from "../db/db";
import { Cart, ProductInCart } from "../components/cart";
import {
	CartNotFoundError,
	EmptyCartError,
	ProductInCartError,
	ProductNotInCartError,
	WrongUserCartError,
	CartAlreadyExistsError
} from "../errors/cartError";
import ProductController from "../controllers/productController";
import { Product } from "../components/product";

/**
 * A class that implements the interaction with the database for all cart-related operations.
 * You are free to implement any method you need here, as long as the requirements are satisfied.
 */
class CartDAO {
	/**
	 *	Given a cart ID, returns the corresponding Cart object
	 * @param id The cart id to retreive
	 * @returns A Promise that either resolves to the cart item, or rejects telling that the user has no active cart
	 */
	getUserCart(username: string): Promise<Cart> {
		return new Promise<Cart>((resolve, reject) => {
			const query = "SELECT * FROM cart WHERE customer = ? AND paid = 0";
			db.get(query, [username], (err: Error | null, res: any) => {
				if (err) reject(err);
				if (!res) reject(CartNotFoundError);

				this.getCartProducts(res.id)
					.then((vec) => resolve(new Cart(res.customer, res.paid, res.paymentDate, res.total, vec)))
					.catch(reject);
			});
		});
	}

	/**
	 *	Given a cart ID, returns the corresponding Cart object
	 * @param id The cart id to retreive
	 * @returns A Promise that either resolves to the cart item, or rejects telling that the user has no active cart
	 */
	getCart(id: number): Promise<Cart> {
		return new Promise<Cart>((resolve, reject) => {
			const query = "SELECT * FROM cart WHERE id = ?";
			db.get(query, [id], (err: Error | null, res: any) => {
				if (err) reject(err);
				if (!res) reject(CartNotFoundError);

				this.getCartProducts(id)
					.then((vec) => resolve(new Cart(res.customer, res.paid, res.paymentDate, res.total, vec)))
					.catch(reject);
			});
		});
	}

	/**
	 *	Retreives id of the cart of a given user
	 * @param username The username of the user whose cart to retreive
	 * @returns A Promise that either resolves to the cart id, or rejects telling that the user has no active cart
	 */
	getUserCartId(username: string): Promise<number> {
		return new Promise<number>((resolve, reject) => {
			const query = "SELECT id FROM cart WHERE customer = ? AND paid = 0";
			db.get(query, [username], (err: Error | null, res: any) => {
				if (err) reject(err);
				if (!res) reject(CartNotFoundError);
				resolve(res.id);
			});
		});
	}

	/**
	 *	Retreives the content of a cart
	 * @param cartID The id cart to retreive
	 * @returns A Promise that resolves to the array of cart products
	 */
	getCartProducts(cartID: number): Promise<ProductInCart[]> {
		return new Promise<ProductInCart[]>((resolve, reject) => {
			const query = "SELECT * FROM productincart WHERE cartId = ?";
			db.get(query, [cartID], (err: Error | null, res: any[]) => {
				if (err) reject(err);

				let vec: ProductInCart[] = [];

				res?.forEach((row: any) => {
					vec.push(new ProductInCart(row.model, row.quantity, row.category, row.price));
				});

				resolve(vec);
			});
		});
	}

	/**
	 *	Creates an empty cart for a given user
	 * @param username The username of the user whose cart to create
	 * @returns A Promise that resolves to true if the user has been created, or rejects telling that the user already has a cart
	 */
	createEmptyCart(username: string): Promise<boolean> {
		return new Promise<boolean>((resolve, reject) => {
			this.getUserCartId(username)
				.then(() => reject(CartAlreadyExistsError))
				.catch((getUserCartError) => {
					if (getUserCartError != CartNotFoundError) reject(getUserCartError);

					const query = 'INSERT INTO cart(customer, paid, paymentDate, total) VALUES (?, 0, "", 0)';
					db.run(query, [username], (err: Error | null, res: any) => {
						if (err) reject(err);
						resolve(true);
					});
				});
		});
	}

	/**
	 *	Retreives a product in the cart
	 * @param product The model of the product
	 * @param cartID The ID of the cart where to search
	 * @returns A Promise that resolves to the item in the cart.
	 */
	getProductInCart(product: string, cartID: number): Promise<ProductInCart> {
		return new Promise<ProductInCart>((resolve, reject) => {
			const query = "SELECT * FROM productincart WHERE cartId = ? AND model = ?";
			db.get(query, [cartID, product], (err: Error | null, res: any) => {
				if (err) return reject(err);
				if (!res) return reject(ProductNotInCartError);
				resolve(new ProductInCart(res.model, res.quantity, res.category, res.price));
			});
		});
	}

	/**
	 *	Creates an empty cart for a given user
	 * @param product The model of the product
	 * @param cartID The ID of the cart where to search
	 * @returns A Promise that resolves when the quantity is updated.
	 */
	increaseProductQuantityInCart(product: string, cartID: number): Promise<null> {
		return new Promise<null>((resolve, reject) => {
			const query = "UPDATE productincart SET quantity = quantity + 1 WHERE cartId = ? AND model = ?";
			db.run(query, [cartID, product], (err: Error | null, res: any) => {
				if (err) reject(err);
				resolve(null);
			});
		});
	}

	/**
	 *	Inserts a new product inside a given cart
	 * @param product The model of the product
	 * @param cartID The ID of the cart where to search
	 * @returns A Promise that resolves when the product is inserted.
	 */
	insertProductInCart(model: string, cartID: number): Promise<boolean> {
		return new Promise<boolean>(async (resolve, reject) => {
			const query = "INSERT INTO productincart(cartId, model, quantity, category, price) VALUES (?, ?, ?, ?, ?)";

			let product: Product;
			try {
				let productController = new ProductController();
				let products = await productController.getProducts("model", null, model);
				product = products[0];
			} catch (err) {
				reject(err);
			}

			db.run(query, [cartID, model, 1, product.category, product.sellingPrice], (err: Error | null, res: any) => {
				if (err) reject(err);
				resolve(true);
			});
		});
	}
}

export default CartDAO;
