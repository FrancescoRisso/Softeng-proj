import { describe, test, expect, jest, afterEach } from "@jest/globals";
import ProductDAO from "../../src/dao/productDAO";
import { Product, Category } from "../../src/components/product";
import db from "../../src/db/db";
import { Database } from "sqlite3";
import { LowProductStockError, ProductAlreadyExistsError, ProductNotFoundError } from "../../src/errors/productError";
import _ from "underscore";

test("", () => {
	expect(1).toEqual(1);
});

jest.mock("../../src/db/db.ts");

class mockGenerator<implType extends (...p: any[]) => any> {
	mockItem;
	impl: implType;

	constructor(object: any, funcName: string, impl: implType) {
		this.impl = impl;
		this.mockItem = jest.spyOn(object, funcName);
	}

	mockAll(...params: Parameters<implType>) {
		this.mockItem.mockImplementation(this.impl(...params));
		return this;
	}

	mockSequence(paramsArray: Parameters<implType>[]) {
		paramsArray.forEach((params) => this.mockItem.mockImplementationOnce(this.impl(...params)));
		return this;
	}

	getMock() {
		return this.mockItem;
	}
}

class DBmockGenerator extends mockGenerator<(mockErr: Error | null, mockRes: any) => Function> {
	constructor(object: any, funcName: string) {
		super(
			object,
			funcName,
			(mockErr, mockRes) =>
				(query: string, params: any[], callback: (err: Error | null, res: any) => void): Database => {
					callback(mockErr, mockRes);
					return {} as Database;
				}
		);
	}
}

type ProductObj = {
	sellingPrice: number;
	model: string;
	category: Category;
	arrivalDate: string;
	details: string;
	quantity: number;
};

const getRandomProduct = (): ProductObj => {
	const id = _.random(1000);
	return {
		sellingPrice: _.random(100),
		model: `Random product #${id}`,
		arrivalDate: "2024-01-01",
		details: `Description of random product #${id}`,
		quantity: _.random(100),
		category: _.sample([Category.APPLIANCE, Category.LAPTOP, Category.SMARTPHONE]) || Category.APPLIANCE
	};
};

const productObjToClass = ({ sellingPrice, model, category, arrivalDate, details, quantity }: ProductObj) =>
	new Product(sellingPrice, model, category, arrivalDate, details, quantity);

afterEach(() => {
	jest.clearAllMocks();
});

describe("ProductDAO", () => {
	describe("registerProduct", () => {
		test("Successfully register new product", async () => {
			const prod = new Product(1, "prod", Category.APPLIANCE, null, null, 1);
			const dao = new ProductDAO();

			const dbGetMock = new DBmockGenerator(db, "get").mockAll(null, null).getMock();
			const dbRunMock = new DBmockGenerator(db, "run").mockAll(null, null).getMock();

			const res = dao.registerProduct(prod);
			await expect(res).resolves.toBeUndefined();
			expect(dbGetMock).toHaveBeenCalledTimes(1);
		});

		test("Successfully register 2 products", async () => {
			const prod1 = new Product(1, "prod1", Category.APPLIANCE, null, null, 1);
			const prod2 = new Product(1, "prod2", Category.APPLIANCE, null, null, 1);
			const dao = new ProductDAO();

			const dbGetMock = new DBmockGenerator(db, "get").mockAll(null, null).getMock();
			const dbRunMock = new DBmockGenerator(db, "run").mockAll(null, null).getMock();

			const res1 = dao.registerProduct(prod1);
			const res2 = dao.registerProduct(prod2);

			await expect(res1).resolves.toBeUndefined();
			await expect(res2).resolves.toBeUndefined();
			expect(dbGetMock).toHaveBeenCalledTimes(2);
			expect(dbRunMock).toHaveBeenCalledTimes(2);
		});

		test("Register twice the same product", async () => {
			const prod1 = new Product(1, "prod1", Category.APPLIANCE, null, null, 1);
			const prod2 = new Product(1, "prod1", Category.APPLIANCE, null, null, 1);
			const dao = new ProductDAO();

			const dbGetMock = new DBmockGenerator(db, "get")
				.mockSequence([
					[null, null],
					[null, JSON.stringify({ model: "prod1" })]
				])
				.getMock();
			const dbRunMock = new DBmockGenerator(db, "run").mockAll(null, null).getMock();

			const res1 = dao.registerProduct(prod1);
			const res2 = dao.registerProduct(prod2);

			await expect(res1).resolves.toBeUndefined();
			await expect(res2).rejects.toBeInstanceOf(ProductAlreadyExistsError);
			expect(dbGetMock).toHaveBeenCalledTimes(2);
			expect(dbRunMock).toHaveBeenCalledTimes(1);
		});

		test("Error in the db during db.get", async () => {
			const prod = new Product(1, "prod", Category.APPLIANCE, null, null, 1);
			const dao = new ProductDAO();

			const dbGetMock = new DBmockGenerator(db, "get").mockAll(Error(), null).getMock();
			const dbRunMock = new DBmockGenerator(db, "run").mockAll(null, null).getMock();

			const res = dao.registerProduct(prod);
			await expect(res).rejects.toBeDefined();

			expect(dbGetMock).toHaveBeenCalledTimes(1);
			expect(dbRunMock).toHaveBeenCalledTimes(0);
		});

		test("Error in the db during db.run", async () => {
			const prod = new Product(1, "prod", Category.APPLIANCE, null, null, 1);
			const dao = new ProductDAO();

			const dbGetMock = new DBmockGenerator(db, "get").mockAll(null, null).getMock();
			const dbRunMock = new DBmockGenerator(db, "run").mockAll(Error(), null).getMock();

			const res = dao.registerProduct(prod);
			await expect(res).rejects.toBeDefined();

			expect(dbGetMock).toHaveBeenCalledTimes(1);
			expect(dbRunMock).toHaveBeenCalledTimes(1);
		});
	});

	describe("changeProductQuantity", () => {
		test("Change quantity of existing product", async () => {
			const dao = new ProductDAO();
			const dbRunMock = new DBmockGenerator(db, "run").mockAll(null, null).getMock();

			const res = dao.changeProductQuantity("model", 10);
			await expect(res).resolves.toBeUndefined();
			expect(dbRunMock).toHaveBeenCalledTimes(1);
		});

		test("Change quantity of non existing product", async () => {
			const dao = new ProductDAO();
			const dbRunMock = new DBmockGenerator(db, "run").mockAll(Error(), null).getMock();

			const res = dao.changeProductQuantity("model", 10);
			await expect(res).rejects.toBeDefined();
			expect(dbRunMock).toHaveBeenCalledTimes(1);
		});

		test("Change quantity to a negative value", async () => {
			const dao = new ProductDAO();
			const dbRunMock = new DBmockGenerator(db, "run").mockAll(null, null).getMock();

			const res = dao.changeProductQuantity("model", -10);
			await expect(res).rejects.toBeDefined();
			expect(dbRunMock).toHaveBeenCalledTimes(1);
		});
	});

	describe("sellProduct", () => {
		test("Sell a correct amount of an existing product", async () => {
			jest.clearAllMocks();
			const dao = new ProductDAO();
			const dbGetMock = new DBmockGenerator(db, "get").mockAll(null, { quantity: 10 }).getMock();
			const dbRunMock = new DBmockGenerator(db, "run").mockAll(null, null).getMock();

			const res = dao.sellProduct("model", 5);
			await expect(res).resolves.toBeUndefined();

			expect(dbRunMock).toHaveBeenCalledTimes(1);
			expect(dbGetMock).toHaveBeenCalledTimes(1);
		});

		test("Sell a negative amount of an existing product", async () => {
			jest.clearAllMocks();
			const dao = new ProductDAO();
			const dbGetMock = new DBmockGenerator(db, "get").mockAll(null, { quantity: 10 }).getMock();
			const dbRunMock = new DBmockGenerator(db, "run").mockAll(null, null).getMock();

			const res = dao.sellProduct("model", -5);
			await expect(res).rejects.toBeUndefined();

			expect(dbRunMock).toHaveBeenCalledTimes(1);
			expect(dbGetMock).toHaveBeenCalledTimes(1);
		});

		test("Sell an amount of an existing product, greater than the available quantity", async () => {
			jest.clearAllMocks();
			const dao = new ProductDAO();
			const dbGetMock = new DBmockGenerator(db, "get").mockAll(null, { quantity: 10 }).getMock();
			const dbRunMock = new DBmockGenerator(db, "run").mockAll(null, null).getMock();

			const res = dao.sellProduct("model", 15);
			await expect(res).rejects.toBeInstanceOf(LowProductStockError);

			expect(dbGetMock).toHaveBeenCalledTimes(1);
			expect(dbRunMock).toHaveBeenCalledTimes(0);
		});

		test("Sell an amount of a non-existing product", async () => {
			jest.clearAllMocks();
			const dao = new ProductDAO();
			const dbGetMock = new DBmockGenerator(db, "get").mockAll(null, null).getMock();
			const dbRunMock = new DBmockGenerator(db, "run").mockAll(null, null).getMock();

			const res = dao.sellProduct("model", 15);
			await expect(res).rejects.toBeInstanceOf(ProductNotFoundError);

			expect(dbGetMock).toHaveBeenCalledTimes(1);
			expect(dbRunMock).toHaveBeenCalledTimes(0);
		});

		test("Error in the db during db.get", async () => {
			jest.clearAllMocks();
			const dao = new ProductDAO();
			const dbGetMock = new DBmockGenerator(db, "get").mockAll(Error(), null).getMock();
			const dbRunMock = new DBmockGenerator(db, "run").mockAll(null, null).getMock();

			const res = dao.sellProduct("model", 5);
			await expect(res).rejects.toBeDefined();

			expect(dbGetMock).toHaveBeenCalledTimes(1);
			expect(dbRunMock).toHaveBeenCalledTimes(0);
		});

		test("Error in the db during db.get", async () => {
			jest.clearAllMocks();
			const dao = new ProductDAO();
			const dbGetMock = new DBmockGenerator(db, "get").mockAll(null, { quantity: 10 }).getMock();
			const dbRunMock = new DBmockGenerator(db, "run").mockAll(Error(), null).getMock();

			const res = dao.sellProduct("model", 5);
			await expect(res).rejects.toBeDefined();

			expect(dbGetMock).toHaveBeenCalledTimes(1);
			expect(dbRunMock).toHaveBeenCalledTimes(1);
		});
	});

	describe("getProducts", () => {
		test("Successfully get all products", async () => {
			const dao = new ProductDAO();

			const products_asObj = new Array(5).map(getRandomProduct);
			const products_asProd = products_asObj.map(productObjToClass);

			const dbAllMock = new DBmockGenerator(db, "all").mockAll(null, products_asObj).getMock();

			const res = dao.getProducts();
			await expect(res).resolves.toEqual(products_asProd);

			expect(dbAllMock).toHaveBeenCalledTimes(1);
		});

		test("Error in the db during db.all", async () => {
			const dao = new ProductDAO();
			const dbAllMock = new DBmockGenerator(db, "all").mockAll(Error(), null).getMock();

			const res = dao.getProducts();
			await expect(res).rejects.toBeDefined();

			expect(dbAllMock).toHaveBeenCalledTimes(1);
		});
	});

	describe("getAvailableProducts", () => {
		test("Successfully get all available products", async () => {
			const dao = new ProductDAO();

			const products_asObj = new Array(5).map(getRandomProduct);
			const products_asProd = products_asObj.map(productObjToClass);

			const dbAllMock = new DBmockGenerator(db, "all").mockAll(null, products_asObj).getMock();

			const res = dao.getAvailableProducts();
			await expect(res).resolves.toEqual(products_asProd);

			expect(dbAllMock).toHaveBeenCalledTimes(1);
		});

		test("Error in the db during db.all", async () => {
			const dao = new ProductDAO();
			const dbAllMock = new DBmockGenerator(db, "all").mockAll(Error(), null).getMock();

			const res = dao.getAvailableProducts();
			await expect(res).rejects.toBeDefined();

			expect(dbAllMock).toHaveBeenCalledTimes(1);
		});
	});

	describe("deleteAllProducts", () => {
		test("Successfully delete all products", async () => {
			const dao = new ProductDAO();
			const dbRunMock = new DBmockGenerator(db, "run").mockAll(null, null).getMock();

			const res = dao.deleteAllProducts();
			await expect(res).resolves.toBeUndefined();

			expect(dbRunMock).toHaveBeenCalledTimes(1);
		});

		test("Error in the db during db.run", async () => {
			const dao = new ProductDAO();
			const dbRunMock = new DBmockGenerator(db, "run").mockAll(Error(), null).getMock();

			const res = dao.deleteAllProducts();
			await expect(res).rejects.toBeDefined();

			expect(dbRunMock).toHaveBeenCalledTimes(1);
		});
	});

	describe("deleteProduct", () => {
		test("Successfully delete a product", async () => {
			const dao = new ProductDAO();
			const dbRunMock = new DBmockGenerator(db, "run").mockAll(null, null).getMock();

			const res = dao.deleteProduct("prod");
			await expect(res).resolves.toBeUndefined();

			expect(dbRunMock).toHaveBeenCalledTimes(1);
		});

		test("Delete a non-existing product", async () => {
			const dao = new ProductDAO();
			const dbRunMock = new DBmockGenerator(db, "run").mockAll(null, null).getMock();

			const res = dao.deleteProduct("prod");
			await expect(res).rejects.toBeUndefined();

			expect(dbRunMock).toHaveBeenCalledTimes(1);
		});

		test("Error in the db during db.run", async () => {
			const dao = new ProductDAO();
			const dbRunMock = new DBmockGenerator(db, "run").mockAll(Error(), null).getMock();

			const res = dao.deleteProduct("prod");
			await expect(res).rejects.toBeDefined();

			expect(dbRunMock).toHaveBeenCalledTimes(1);
		});
	});
});
