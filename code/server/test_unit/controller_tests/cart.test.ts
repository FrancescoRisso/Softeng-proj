import {test, expect, jest} from "@jest/globals"


import CartDAO from "../../src/dao/cartDAO";
import CartController from "../../src/controllers/cartController";
import {Role, User} from "../../src/components/user";
import {CartNotFoundError} from "../../src/errors/cartError";
import {Cart} from "../../src/components/cart";

jest.mock("../../src/dao/userDAO")

const user = new User('test', 'test', 'test', Role.CUSTOMER, 'test', '');
const cart = new Cart('', false, '', 1000, [])

afterEach(() => {
    jest.clearAllMocks()
})

describe('addToCart', () => {
    // todo to be implemented when getProductByModel is implemented
    test("success", async () => {
    });
    test("", async () => {
    });
})

describe('getCart', () => {
    test("success", async () => {
        const cartId = 1
        jest.spyOn(CartDAO.prototype, "getCart").mockResolvedValueOnce(cart)
        jest.spyOn(CartController.prototype, "getCartId").mockResolvedValueOnce(cartId)

        const cartController = new CartController();
        await cartController.getCart(user)

        expect(CartController.prototype.getCartId).toHaveBeenCalledTimes(1)
        expect(CartController.prototype.getCartId).toHaveBeenCalledWith(user)
        expect(CartDAO.prototype.getCart).toHaveBeenCalledTimes(1)
        expect(CartDAO.prototype.getCart).toHaveBeenCalledWith(cartId)
    });
    test("fail", async () => {
        jest.spyOn(CartDAO.prototype, "getCart")
        jest.spyOn(CartController.prototype, "getCartId").mockRejectedValueOnce(new Error());

        const cartController = new CartController();
        try {
            await cartController.getCart(user)
            fail()
        } catch (err) {
            expect(CartController.prototype.getCartId).toHaveBeenCalledTimes(1)
            expect(CartController.prototype.getCartId).toHaveBeenCalledWith(user)

            expect(CartDAO.prototype.getCart).toHaveBeenCalledTimes(0)
        }
    });
})

describe('getCartId', () => {
    test("success", async () => {
        const cartId = 1

        jest.spyOn(CartDAO.prototype, "getUserCartId").mockResolvedValueOnce(cartId);

        const cartController = new CartController();
        await cartController.getCartId(user)

        expect(CartDAO.prototype.getUserCartId).toHaveBeenCalledTimes(1)
        expect(CartDAO.prototype.getUserCartId).toHaveBeenCalledWith(user.username)
    });
    test("CartNotFoundError", async () => {
        const model = "test"
        const cartId = 1

		// TEST UPDATES: the errors should be instanciated, not returned as a class. This was corrected in the code. Therefore, please change "CartNotFoundError" to "new CartNotFoundError()"
        jest.spyOn(CartDAO.prototype, "getUserCartId").mockRejectedValue(CartNotFoundError);
        jest.spyOn(CartDAO.prototype, "createEmptyCart");

        const cartController = new CartController();
        try {
            await cartController.getCartId(user)
            fail()
        } catch (err) {
            expect(CartDAO.prototype.getUserCartId).toHaveBeenCalledTimes(2)
            expect(CartDAO.prototype.getUserCartId).toHaveBeenCalledWith(user.username)
            expect(CartDAO.prototype.createEmptyCart).toHaveBeenCalledTimes(1)
        }
    });
})

describe('checkoutCart', () => {
    test("success", async () => {
        const cartId = 1;
        jest.spyOn(CartController.prototype, "getCartId").mockResolvedValueOnce(cartId);
        jest.spyOn(CartDAO.prototype, "checkoutCart").mockResolvedValueOnce(true);

        const cartController = new CartController();
        await cartController.checkoutCart(user)

        expect(CartDAO.prototype.checkoutCart).toHaveBeenCalledTimes(1)
        expect(CartController.prototype.getCartId).toHaveBeenCalledTimes(1)

		// TEST UPDATES: when doing the checkout, a new cart should not be created, therefore I added a boolean (true) parameter to handle that. Please add a "true" extra parameter to this function call
        expect(CartController.prototype.getCartId).toHaveBeenCalledWith(user)
    });
    test("fail", async () => {
        jest.spyOn(CartController.prototype, "getCartId").mockRejectedValueOnce(new Error());
        jest.spyOn(CartDAO.prototype, "checkoutCart")

        const cartController = new CartController();
        try {
            await cartController.checkoutCart(user)
            fail()
        } catch (err) {
            expect(CartController.prototype.getCartId).toHaveBeenCalledTimes(1)
			
		// TEST UPDATES: when doing the checkout, a new cart should not be created, therefore I added a boolean (true) parameter to handle that. Please add a "true" extra parameter to this function call
            expect(CartController.prototype.getCartId).toHaveBeenCalledWith(user)
            expect(CartDAO.prototype.checkoutCart).toHaveBeenCalledTimes(0)
        }
    });
})

describe('getCustomerCarts', () => {
    test("success", async () => {
        jest.spyOn(CartDAO.prototype, "getUserAllPaidCarts").mockResolvedValueOnce([cart]);

        const cartController = new CartController();
        await cartController.getCustomerCarts(user)

        expect(CartDAO.prototype.getUserAllPaidCarts).toHaveBeenCalledTimes(1)
        expect(CartDAO.prototype.getUserAllPaidCarts).toHaveBeenCalledWith(user.username)
    });
    test("fail", async () => {
        jest.spyOn(CartDAO.prototype, "getUserAllPaidCarts").mockRejectedValueOnce(new Error());

        const cartController = new CartController();
        try {
            await cartController.getCustomerCarts(user)
            fail()
        } catch (err) {
            expect(CartDAO.prototype.getUserAllPaidCarts).toHaveBeenCalledTimes(1)
            expect(CartDAO.prototype.getUserAllPaidCarts).toHaveBeenCalledWith(user.username)
        }
    });
})

describe('removeProductFromCart', () => {
    // todo to be implemented when getProductByModel is implemented
    test("success", async () => {
    });
    test("", async () => {
    });
})

describe('clearCart', () => {
    test("success", async () => {
        const cartId = 1;
        jest.spyOn(CartController.prototype, "getCart").mockResolvedValueOnce(cart);
        jest.spyOn(CartController.prototype, "getCartId").mockResolvedValueOnce(cartId);
        jest.spyOn(CartDAO.prototype, "removeProductFromCart").mockResolvedValueOnce(true);

        const cartController = new CartController();
        await cartController.clearCart(user)

        expect(CartController.prototype.getCartId).toHaveBeenCalledTimes(1)

		// TEST UPDATES: when doing the checkout, a new cart should not be created, therefore I added a boolean (true) parameter to handle that. Please add a "true" extra parameter to this function call
        expect(CartController.prototype.getCartId).toHaveBeenCalledWith(user)

        expect(CartController.prototype.getCart).toHaveBeenCalledTimes(1)
        expect(CartController.prototype.getCart).toHaveBeenCalledWith(user)

        expect(CartDAO.prototype.removeProductFromCart).toHaveBeenCalledTimes(0)
    });
    test("fail", async () => {
        const cartId = 1;
        jest.spyOn(CartController.prototype, "getCart").mockRejectedValueOnce(new Error());
        jest.spyOn(CartController.prototype, "getCartId")
        jest.spyOn(CartDAO.prototype, "removeProductFromCart")

        const cartController = new CartController();
        try {
            await cartController.clearCart(user)
            fail()
        } catch (err) {
            expect(CartController.prototype.getCartId).toHaveBeenCalledTimes(1)
			
		// TEST UPDATES: when doing the checkout, a new cart should not be created, therefore I added a boolean (true) parameter to handle that. Please add a "true" extra parameter to this function call
            expect(CartController.prototype.getCartId).toHaveBeenCalledWith(user)

            expect(CartController.prototype.getCart).toHaveBeenCalledTimes(0)

            expect(CartDAO.prototype.removeProductFromCart).toHaveBeenCalledTimes(0)
        }
    });
})

describe('deleteAllCarts', () => {
    test("success", async () => {
        jest.spyOn(CartDAO.prototype, "deleteAllProductsInCarts").mockResolvedValueOnce(true);
        jest.spyOn(CartDAO.prototype, "deleteAllCarts").mockResolvedValueOnce(true);

        const cartController = new CartController();
        await cartController.deleteAllCarts()

        expect(CartDAO.prototype.deleteAllProductsInCarts).toHaveBeenCalledTimes(1)
        expect(CartDAO.prototype.deleteAllProductsInCarts).toHaveBeenCalledWith()

        expect(CartDAO.prototype.deleteAllCarts).toHaveBeenCalledTimes(1)
        expect(CartDAO.prototype.deleteAllCarts).toHaveBeenCalledWith()
    });
    test("fail", async () => {
        jest.spyOn(CartDAO.prototype, "deleteAllProductsInCarts").mockRejectedValueOnce(new Error())
        jest.spyOn(CartDAO.prototype, "deleteAllCarts").mockResolvedValueOnce(true)

        const cartController = new CartController();
        try {
            await cartController.deleteAllCarts()
            fail()
        } catch (err) {
            expect(CartDAO.prototype.deleteAllProductsInCarts).toHaveBeenCalledTimes(1)
            expect(CartDAO.prototype.deleteAllProductsInCarts).toHaveBeenCalledWith()

            expect(CartDAO.prototype.deleteAllCarts).toHaveBeenCalledTimes(0)
        }

    });
})

describe('getAllCarts', () => {
    test("success", async () => {
        jest.spyOn(CartDAO.prototype, "getAllCarts").mockResolvedValueOnce([cart]);

        const cartController = new CartController();
        await cartController.getAllCarts()

        expect(CartDAO.prototype.getAllCarts).toHaveBeenCalledTimes(1)
    });
    test("fail", async () => {
        jest.spyOn(CartDAO.prototype, "getAllCarts").mockRejectedValueOnce(new Error());

        const cartController = new CartController();
        try {
            await cartController.getAllCarts()
            fail()
        } catch (err) {
            expect(CartDAO.prototype.getAllCarts).toHaveBeenCalledWith()
            expect(CartDAO.prototype.getAllCarts).toHaveBeenCalledTimes(1)
        }

    });
})
