import {describe, expect, jest, test} from "@jest/globals"

import db from "../../src/db/db"
import {Database} from "sqlite3"
import CartDAO from "../../src/dao/cartDAO";
import {Cart, ProductInCart} from "../../src/components/cart";
import {Category, Product} from "../../src/components/product";

jest.mock("../../src/db/db.ts")

afterEach(() => {
    jest.clearAllMocks()
})

const product = new Product(1000, 'iphon13', Category.SMARTPHONE, '2024-01-01', '', 10)
const productInCart = new ProductInCart(product.model, product.quantity, product.category, product.sellingPrice)
const cart = new Cart('', false, '', 1000, [productInCart])
const username = 'test'

describe("getCart", () => {
    test("success", async () => {
        const cartId = 1
        jest.spyOn(db, "get").mockImplementation((query: string, params: any, callback: (err: Error | null, res: any) => void) => {
            callback(null, cart)
            return {} as Database
        })
        jest.spyOn(CartDAO.prototype, "getCartProducts").mockResolvedValueOnce(cart.products)

        const cartDAO = new CartDAO()
        const result = await cartDAO.getCart(cartId)

        expect(result).toStrictEqual(cart)
        expect(CartDAO.prototype.getCartProducts).toHaveBeenCalledTimes(1)
    })
})

describe("getUserCartId", () => {
    test("success", async () => {
        const cartId = 1
        jest.spyOn(db, "get").mockImplementation((query: string, params: any, callback: (err: Error | null, res: any) => void) => {
            callback(null, {
                id: cartId
            })
            return {} as Database
        })

        const cartDAO = new CartDAO()
        const result = await cartDAO.getUserCartId(username)

        expect(result).toStrictEqual(cartId)
    })
})

describe("getCartProducts", () => {
    test("success", async () => {
        const cartId = 1
        jest.spyOn(db, "all").mockImplementation((query: string, params: any, callback: (err: Error | null, res: any) => void) => {
            callback(null, cart.products)
            return {} as Database
        })

        const cartDAO = new CartDAO()
        const result = await cartDAO.getCartProducts(cartId)

        expect(result).toStrictEqual(cart.products)
    })
})

describe("getProductInCart", () => {
    test("success", async () => {
        const cartId = 1
        jest.spyOn(db, "get").mockImplementation((query: string, params: any, callback: (err: Error | null, res: any) => void) => {
            callback(null, productInCart)
            return {} as Database
        })

        const cartDAO = new CartDAO()
        const result = await cartDAO.getProductInCart(product, cartId)

        expect(result).toStrictEqual(productInCart)
    })
})
