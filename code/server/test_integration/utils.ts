import { Product, Category } from "../src/components/product";
import db from "../src/db/db";

export const query_db = (query: string): Promise<any[]> => {
	return new Promise<any[]>((resolve, reject) => {
		db.all(query, [], (err, res) => {
			if (err) reject(err);
			else resolve(res);
		});
	});
};

export const emptyDB = (): Promise<void> => {
	return new Promise<void>((resolve, reject) => {
		db.run("DELETE FROM productreview", (err: any, _: any) => {
			if (err) return reject();
			db.run("DELETE FROM productincart", (err: any, _: any) => {
				if (err) return reject();
				db.run("DELETE FROM cart", (err: any, _: any) => {
					if (err) return reject();
					db.run("DELETE FROM products", (err: any, _: any) => {
						if (err) return reject();
						db.run("DELETE FROM users", (err: any, _: any) => {
							if (err) return reject();
							resolve();
						});
					});
				});
			});
		});
	});
};

export const getDefaultProduct = () => new Product(1, "prod", Category.LAPTOP, null, null, 10);

export const insertDefaultProduct = async () => {
	await db.run(
		`INSERT INTO products
		(sellingPrice, model, category, arrivalDate, details, quantity)
		VALUES
		(1, "prod", "Laptop", null, null, 10)`
	);
};
