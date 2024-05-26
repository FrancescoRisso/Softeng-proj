const PRODUCT_NOT_FOUND = "Product not found";
const PRODUCT_ALREADY_EXISTS = "The product already exists";
const PRODUCT_SOLD = "Product already sold";
const EMPTY_PRODUCT_STOCK = "Product stock is empty";
const LOW_PRODUCT_STOCK = "Product stock cannot satisfy the requested quantity";
//ADDED
const NEGATIVE_QUANTITY = "Quantity cannot be negative";
const MISSING_FIELDS =
	"Some fields are missing. Be sure to complete at least Model, Category, Quantity and Selling Price";

/**
 * Represents an error that occurs when a product is not found.
 */
class ProductNotFoundError extends Error {
	customMessage: string;
	customCode: number;

	constructor() {
		super();
		this.customMessage = PRODUCT_NOT_FOUND;
		this.customCode = 404;
	}
}

/**
 * Represents an error that occurs when a product id already exists.
 */
class ProductAlreadyExistsError extends Error {
	customMessage: string;
	customCode: number;

	constructor() {
		super();
		this.customMessage = PRODUCT_ALREADY_EXISTS;
		this.customCode = 409;
	}
}

/**
 * Represents an error that occurs when a product is already sold.
 */
class ProductSoldError extends Error {
	customMessage: string;
	customCode: number;

	constructor() {
		super();
		this.customMessage = PRODUCT_SOLD;
		this.customCode = 409;
	}
}

class EmptyProductStockError extends Error {
	customMessage: string;
	customCode: number;

	constructor() {
		super();
		this.customMessage = EMPTY_PRODUCT_STOCK;
		this.customCode = 409;
	}
}

class LowProductStockError extends Error {
	customMessage: string;
	customCode: number;

	constructor() {
		super();
		this.customMessage = LOW_PRODUCT_STOCK;
		this.customCode = 409;
	}
}

//ADDED

// Missing Fields for Product Registration

class NegativeQuantityError extends Error {
	customMessage: string;
	customCode: number;

	constructor() {
		super();
		this.customMessage = NEGATIVE_QUANTITY;
		this.customCode = 409;
	}
}

// Can't register op in operationsProduct

// Negative quantity
class MissingFieldsError extends Error {
	customMessage: string;
	customCode: number;

	constructor() {
		super();
		this.customMessage = MISSING_FIELDS;
		this.customCode = 409;
	}
}

export {
	ProductNotFoundError,
	ProductAlreadyExistsError,
	ProductSoldError,
	EmptyProductStockError,
	LowProductStockError,
	NegativeQuantityError,
	MissingFieldsError
};
