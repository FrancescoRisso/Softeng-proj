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

/**
 * A class that implements the interaction with the database for all cart-related operations.
 * You are free to implement any method you need here, as long as the requirements are satisfied.
 */
class CartDAO {
	/**
	 *	Retreives the cart of a given user
	 * @param username The username of the user whose cart to retreive
	 * @returns A Promise that either resolves to the cart item, or rejects telling that the user has no active cart
	 */
	getUserCart(username: string): Promise<Cart> {
		return new Promise<Cart>((resolve, reject) => {
			const query = "SELECT * FROM cart WHERE customer = ? AND paid = 0";
			db.get(query, [username], (err: Error | null, res: any) => {
				if (err) {
					reject(err);
					return;
				}

				if (!res) {
					reject(CartNotFoundError);
					return;
				}

				this.getCartProducts(res.id)
					.then((vec) => {
						resolve(new Cart(res.customer, res.paid, res.paymentDate, res.total, vec));
					})
					.catch((err) => {
						reject(err);
					});
			});
		});
	}

	/**
	 *	Retreives the content of a cart
	 * @param username The username of the user whose cart to retreive
	 * @returns A Promise that either resolves to the cart item, or rejects telling that the user has no active cart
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
	 * @returns A Promise that resolves to true if the user has been created.
	 */
	createEmptyCart(username: string): Promise<boolean> {
		return new Promise<boolean>((resolve, reject) => {
			this.getUserCart(username)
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
}

export default CartDAO;
