import { describe, test, expect, jest, beforeAll, beforeEach, afterEach } from "@jest/globals"
import request from 'supertest'
import express from 'express';
import { app } from "../../index"

import UserController from "../../src/controllers/userController"
import Authenticator from "../../src/routers/auth";
import ErrorHandler from "../../src/helper";
import { User, Role } from "../../src/components/user";

import { Request, Response, NextFunction } from 'express';

const baseURL = "/ezelectronics"

let mockAdmin = new User("adminUsername", "adminName", "adminSurname", Role.ADMIN, "adminAddress", "adminBirthdate");
let mockManager = new User("managerUsername", "managerName", "managerSurname", Role.MANAGER, "managerAddress", "managerBirthdate");
let mockCustomer = new User("customerUsername", "customerName", "customerSurname", Role.CUSTOMER, "customerAddress", "customerBirthdate");

declare module 'express-serve-static-core' {
    interface Request {
        user?: User;
    }
}

//Example of a unit test for the POST ezelectronics/users route
//The test checks if the route returns a 200 success code
//The test also expects the createUser method of the controller to be called once with the correct parameters

test("It should return a 200 success code", async () => {
    const testUser = { //Define a test user object sent to the route
        username: "test",
        name: "test",
        surname: "test",
        password: "test",
        role: "Manager"
    }
    jest.spyOn(UserController.prototype, "createUser").mockResolvedValueOnce(true) //Mock the createUser method of the controller
    const response = await request(app).post(baseURL + "/users").send(testUser) //Send a POST request to the route
    expect(response.status).toBe(200) //Check if the response status is 200
    expect(UserController.prototype.createUser).toHaveBeenCalledTimes(1) //Check if the createUser method has been called once
    //Check if the createUser method has been called with the correct parameters
    expect(UserController.prototype.createUser).toHaveBeenCalledWith(
        testUser.username,
        testUser.name,
        testUser.surname,
        testUser.password,
        testUser.role)
})



describe("UserRoutes", () => {

    describe("POST /users", () => {
        // Mock Authenticator middleware
        jest.mock("../../src/routers/auth", () => {
            return jest.fn().mockImplementation(() => {
                return {
                    isLoggedIn: jest.fn((req: Request, res: Response, next: NextFunction) => next()),
                    isAdmin: jest.fn((req: Request, res: Response, next: NextFunction) => next())
                };
            });
        });

        const validUser = {
            username: "test",
            name: "test",
            surname: "test",
            password: "test",
            role: "Manager"
        };
    
        test("It should create a user and return a 200 status code", async () => {
            jest.spyOn(UserController.prototype, "createUser").mockResolvedValueOnce(true);
            const response = await request(app).post(baseURL).send(validUser);
            expect(response.status).toBe(200);
            expect(UserController.prototype.createUser).toHaveBeenCalledTimes(1);
            expect(UserController.prototype.createUser).toHaveBeenCalledWith(
                validUser.username,
                validUser.name,
                validUser.surname,
                validUser.password,
                validUser.role
            );
        });
    
        test("It should return a 400 status code if username is missing", async () => {
            const invalidUser = { ...validUser, username: "" };
            const response = await request(app).post(baseURL).send(invalidUser);
            expect(response.status).toBe(400);
        });
    
        test("It should return a 400 status code if name is missing", async () => {
            const invalidUser = { ...validUser, name: "" };
            const response = await request(app).post(baseURL).send(invalidUser);
            expect(response.status).toBe(400);
        });
    
        test("It should return a 400 status code if surname is missing", async () => {
            const invalidUser = { ...validUser, surname: "" };
            const response = await request(app).post(baseURL).send(invalidUser);
            expect(response.status).toBe(400);
        });
    
        test("It should return a 400 status code if password is missing", async () => {
            const invalidUser = { ...validUser, password: "" };
            const response = await request(app).post(baseURL).send(invalidUser);
            expect(response.status).toBe(400);
        });
    
        test("It should return a 400 status code if role is missing", async () => {
            const invalidUser = { ...validUser, role: "" };
            const response = await request(app).post(baseURL).send(invalidUser);
            expect(response.status).toBe(400);
        });
    
        test("It should return a 400 status code if role is invalid", async () => {
            const invalidUser = { ...validUser, role: "InvalidRole" };
            const response = await request(app).post(baseURL).send(invalidUser);
            expect(response.status).toBe(400);
        });
    
        test("It should return a 409 status code if username already exists", async () => {
            jest.spyOn(UserController.prototype, "createUser").mockRejectedValueOnce(new Error("Username already exists"));
            const response = await request(app).post(baseURL).send(validUser);
            expect(response.status).toBe(409);
        });
    });



    describe("GET /users", () => {
        // Mock Authenticator middleware
        jest.mock("../../src/routers/auth", () => {
            return jest.fn().mockImplementation(() => {
                return {
                    isLoggedIn: jest.fn((req: Request, res: Response, next: NextFunction) => {
                        req.user = mockAdmin; // Mock user as logged in and Admin by default
                        next();
                    }),
                    isAdmin: jest.fn((req: Request, res: Response, next: NextFunction) => {
                        if (req.user && req.user.role === "Admin") {
                            return next();
                        } else {
                            return res.status(403).send("Forbidden");
                        }
                    })
                };
            });
        });

        test("It should return 403 if the user is not logged in", async () => {
            // Override isLoggedIn to simulate user not logged in
            Authenticator.prototype.isLoggedIn = jest.fn((req: Request, res: Response, next: NextFunction) => res.status(401).send("Unauthorized"));
            const response = await request(app).get(baseURL + "/users");
            expect(response.status).toBe(401);
            expect(response.text).toBe("Unauthorized");
        });

        test("It should return 403 if the user is not an admin", async () => {
            // Override isLoggedIn to simulate logged in user
            Authenticator.prototype.isLoggedIn = jest.fn((req: Request, res: Response, next: NextFunction) => {
                req.user = mockCustomer; // Mock user as logged in but not Admin
                next();
            });
            const response = await request(app).get(baseURL + "/users");
            expect(response.status).toBe(403);
            expect(response.text).toBe("Forbidden");
        });

        test("It should retrieve all users and return a 200 status code if the user is an admin", async () => {
            const users = [mockAdmin, mockManager, mockCustomer];
            jest.spyOn(UserController.prototype, "getUsers").mockResolvedValueOnce(users);
            const response = await request(app).get(baseURL + "/users");
            expect(response.status).toBe(200);
            expect(response.body).toEqual(users);
            expect(UserController.prototype.getUsers).toHaveBeenCalledTimes(1);
        });
    });



    describe("GET /users/roles/:role", () => {
        // Mock Authenticator middleware
        jest.mock("../../src/routers/auth", () => {
            return jest.fn().mockImplementation(() => {
                return {
                    isLoggedIn: jest.fn((req: Request, res: Response, next: NextFunction) => next()),
                    isAdmin: jest.fn((req: Request, res: Response, next: NextFunction) => next())
                };
            });
        });

        test("It should require the user to be logged in", async () => {
            const authMock = Authenticator.prototype.isLoggedIn as jest.Mock;
            authMock.mockImplementationOnce((req: Request, res: Response, next: NextFunction) => {
                res.status(401).end();
            });

            const response = await request(app).get(`${baseURL}/users/roles/Manager`);
            expect(response.status).toBe(401);
            expect(authMock).toHaveBeenCalledTimes(1);
        });

        test("It should require the user to be an admin", async () => {
            const authMock = Authenticator.prototype.isAdmin as jest.Mock;
            authMock.mockImplementationOnce((req: Request, res: Response, next: NextFunction) => {
                res.status(403).end();
            });

            const response = await request(app).get(`${baseURL}/users/roles/Manager`);
            expect(response.status).toBe(403);
            expect(authMock).toHaveBeenCalledTimes(1);
        });

        test("It should validate the role parameter", async () => {
            const invalidRoles = ["InvalidRole", "", null];

            for (const role of invalidRoles) {
                const response = await request(app).get(`${baseURL}/users/roles/${role}`);
                expect(response.status).toBe(400);
            }
        });

        test("It should retrieve users by role and return a 200 status code", async () => {
            const role = "Manager";
            const users = [mockAdmin, mockManager, mockCustomer];
            jest.spyOn(UserController.prototype, "getUsersByRole").mockResolvedValueOnce(users);

            const response = await request(app).get(`${baseURL}/users/roles/${role}`);
            expect(response.status).toBe(200);
            expect(response.body).toEqual([mockManager]);
            expect(UserController.prototype.getUsersByRole).toHaveBeenCalledTimes(1);
            expect(UserController.prototype.getUsersByRole).toHaveBeenCalledWith(role);
        });

        test("It should return an empty array if no users with the specified role are found", async () => {
            const role = "Manager";
            jest.spyOn(UserController.prototype, "getUsersByRole").mockResolvedValueOnce([]);

            const response = await request(app).get(`${baseURL}/users/roles/${role}`);
            expect(response.status).toBe(200);
            expect(response.body).toEqual([]);
            expect(UserController.prototype.getUsersByRole).toHaveBeenCalledTimes(1);
            expect(UserController.prototype.getUsersByRole).toHaveBeenCalledWith(role);
        });
    });



    describe("GET /users/:username", () => {
        // Mock Authenticator middleware
        jest.mock("../../src/routers/auth", () => {
            return jest.fn().mockImplementation(() => {
                return {
                    isLoggedIn: jest.fn((req: Request, res: Response, next: NextFunction) => {
                        req.user = mockAdmin; // Mock logged in user
                        next();
                    }),
                    isAdmin: jest.fn((req: Request, res: Response, next: NextFunction) => {
                        if (req.user && req.user.role === "Admin") next();
                        else res.status(403).end();
                    })
                };
            });
        });

        test("It should retrieve a user by username if the logged in user is an Admin", async () => {
            const username = "test";
            const user = { username, role: "Customer" };
            jest.spyOn(UserController.prototype, "getUserByUsername").mockResolvedValueOnce(user);
            const response = await request(app).get(`${baseURL}/users/${username}`);
            expect(response.status).toBe(200);
            expect(response.body).toEqual(user);
            expect(UserController.prototype.getUserByUsername).toHaveBeenCalledTimes(1);
            expect(UserController.prototype.getUserByUsername).toHaveBeenCalledWith(expect.any(Object), username);
        });

        test("It should retrieve a user by username if the logged in user is the same user", async () => {
            const username = "customerName";
            const user = mockCustomer;
            Authenticator.prototype.isLoggedIn.mockImplementationOnce((req, res, next) => {
                req.user = { username, role: "Customer" }; // Mock logged in user as the same user
                next();
            });
            jest.spyOn(UserController.prototype, "getUserByUsername").mockResolvedValueOnce(user);
            const response = await request(app).get(`${baseURL}/users/${username}`);
            expect(response.status).toBe(200);
            expect(response.body).toEqual(user);
            expect(UserController.prototype.getUserByUsername).toHaveBeenCalledTimes(1);
            expect(UserController.prototype.getUserByUsername).toHaveBeenCalledWith(expect.any(Object), username);
        });

        test("It should return a 403 status code if a non-Admin user tries to retrieve data of another user", async () => {
            const username = "otherUser";
            Authenticator.prototype.isLoggedIn.mockImplementationOnce((req, res, next) => {
                req.user = { username: "test", role: "Customer" }; // Mock logged in user as a different user
                next();
            });
            jest.spyOn(UserController.prototype, "getUserByUsername").mockImplementation(() => {
                throw new Error("Forbidden");
            });
            const response = await request(app).get(`${baseURL}/users/${username}`);
            expect(response.status).toBe(403);
            expect(UserController.prototype.getUserByUsername).toHaveBeenCalledTimes(0);
        });

        test("It should return a 404 status code if the username does not represent an existing user", async () => {
            const username = "nonExistentUser";
            jest.spyOn(UserController.prototype, "getUserByUsername").mockResolvedValueOnce(null);
            const response = await request(app).get(`${baseURL}/users/${username}`);
            expect(response.status).toBe(404);
            expect(UserController.prototype.getUserByUsername).toHaveBeenCalledTimes(1);
            expect(UserController.prototype.getUserByUsername).toHaveBeenCalledWith(expect.any(Object), username);
        });
    });



    describe("DELETE /users/:username", () => {
        // Mock Authenticator middleware
        jest.mock("../../src/routers/auth", () => {
            return jest.fn().mockImplementation(() => {
                return {
                    isLoggedIn: jest.fn((req: Request, res: Response, next: NextFunction) => next()),
                    isAdmin: jest.fn((req: Request, res: Response, next: NextFunction) => {
                        if (req.user && req.user.role === 'Admin') {
                            return next();
                        } else {
                            return res.status(403).end();
                        }
                    })
                };
            });
        });

        beforeEach(() => {
            jest.clearAllMocks();
        });
    
        const adminUser = { username: "admin", role: "Admin" };
        const managerUser = { username: "manager", role: "Manager" };
    
        test("It should delete any user if the requester is an Admin and return a 200 status code", async () => {
            const usernameToDelete = "user1";
            jest.spyOn(UserController.prototype, "deleteUser").mockResolvedValueOnce(true);
            const response = await request(app)
                .delete(`${baseURL}/users/${usernameToDelete}`)
                .set("user", JSON.stringify(adminUser));
            expect(response.status).toBe(200);
            expect(UserController.prototype.deleteUser).toHaveBeenCalledTimes(1);
            expect(UserController.prototype.deleteUser).toHaveBeenCalledWith(adminUser, usernameToDelete);
        });
    
        test("It should not delete another Admin and return a 403 status code", async () => {
            const anotherAdmin = { username: "admin2", role: "Admin" };
            jest.spyOn(UserController.prototype, "deleteUser").mockImplementationOnce(() => {
                throw { status: 403 };
            });
            const response = await request(app)
                .delete(`${baseURL}/users/${anotherAdmin.username}`)
                .set("user", JSON.stringify(adminUser));
            expect(response.status).toBe(403);
            expect(UserController.prototype.deleteUser).toHaveBeenCalledTimes(1);
            expect(UserController.prototype.deleteUser).toHaveBeenCalledWith(adminUser, anotherAdmin.username);
        });
    
        test("It should delete own data if the requester is not an Admin and return a 200 status code", async () => {
            jest.spyOn(UserController.prototype, "deleteUser").mockResolvedValueOnce(true);
            const response = await request(app)
                .delete(`${baseURL}/users/${managerUser.username}`)
                .set("user", JSON.stringify(managerUser));
            expect(response.status).toBe(200);
            expect(UserController.prototype.deleteUser).toHaveBeenCalledTimes(1);
            expect(UserController.prototype.deleteUser).toHaveBeenCalledWith(managerUser, managerUser.username);
        });
    
        test("It should not delete another user's data if the requester is not an Admin and return a 403 status code", async () => {
            const usernameToDelete = "user2";
            const nonAdminUser = { username: "user1", role: "Manager" };
            jest.spyOn(UserController.prototype, "deleteUser").mockImplementationOnce(() => {
                throw { status: 403 };
            });
            const response = await request(app)
                .delete(`${baseURL}/users/${usernameToDelete}`)
                .set("user", JSON.stringify(nonAdminUser));
            expect(response.status).toBe(403);
            expect(UserController.prototype.deleteUser).toHaveBeenCalledTimes(1);
            expect(UserController.prototype.deleteUser).toHaveBeenCalledWith(nonAdminUser, usernameToDelete);
        });
    
        test("It should return a 404 status code if the username does not exist", async () => {
            const nonExistingUser = "nonExistingUser";
            jest.spyOn(UserController.prototype, "deleteUser").mockImplementationOnce(() => {
                throw { status: 404 };
            });
            const response = await request(app)
                .delete(`${baseURL}/users/${nonExistingUser}`)
                .set("user", JSON.stringify(adminUser));
            expect(response.status).toBe(404);
            expect(UserController.prototype.deleteUser).toHaveBeenCalledTimes(1);
            expect(UserController.prototype.deleteUser).toHaveBeenCalledWith(adminUser, nonExistingUser);
        });    
    });



    describe("DELETE /users", () => {
        // Mock Authenticator middleware
        jest.mock("../../src/routers/auth", () => {
            return jest.fn().mockImplementation(() => {
                return {
                    isLoggedIn: jest.fn((req: Request, res: Response, next: NextFunction) => next()),
                    isAdmin: jest.fn((req: Request, res: Response, next: NextFunction) => next())
                };
            });
        });

        test("It should delete all users and return a 200 status code if user is logged in and admin", async () => {
            jest.spyOn(UserController.prototype, "deleteAll").mockResolvedValueOnce(true);
            const response = await request(app).delete(`${baseURL}/users`);
            expect(response.status).toBe(200);
            expect(UserController.prototype.deleteAll).toHaveBeenCalledTimes(1);
        });

        test("It should return a 401 status code if user is not logged in", async () => {
            const mockAuthenticator = require("../../src/routers/auth");
            mockAuthenticator.isLoggedIn.mockImplementationOnce((req, res, next) => {
                res.status(401).send("Not logged in");
            });

            const response = await request(app).delete(`${baseURL}/users`);
            expect(response.status).toBe(401);
            expect(response.text).toBe("Not logged in");
            expect(UserController.prototype.deleteAll).not.toHaveBeenCalled();
        });

        test("It should return a 403 status code if user is not an admin", async () => {
            const mockAuthenticator = require("../../src/routers/auth");
            mockAuthenticator.isAdmin.mockImplementationOnce((req, res, next) => {
                res.status(403).send("Not an admin");
            });

            const response = await request(app).delete(`${baseURL}/users`);
            expect(response.status).toBe(403);
            expect(response.text).toBe("Not an admin");
            expect(UserController.prototype.deleteAll).not.toHaveBeenCalled();
        });

        test("It should handle errors gracefully", async () => {
            jest.spyOn(UserController.prototype, "deleteAll").mockRejectedValueOnce(new Error("Deletion failed"));
            const response = await request(app).delete(`${baseURL}/users`);
            expect(response.status).toBe(500);
            expect(response.text).toContain("Deletion failed");
        });
    });



    describe("PATCH /users/:username", () => {
        // Mock Authenticator middleware
        jest.mock("../../src/routers/auth", () => {
            return jest.fn().mockImplementation(() => {
                return {
                    isLoggedIn: jest.fn((req: Request, res: Response, next: NextFunction) => next()),
                    isAdmin: jest.fn((req: Request, res: Response, next: NextFunction) => {
                        req.user = mockAdmin;
                        next();
                    })
                };
            });
        });

        let authServiceMock;

        const mockApp = express();
        beforeAll(() => {
            authServiceMock = new Authenticator(mockApp);
        });

        beforeEach(() => {
            jest.clearAllMocks();
        });

        test("It should update user information and return a 200 status code when user is authenticated", async () => {
            const username = "testUser";
            const updateUser = {
                name: "newName",
                surname: "newSurname",
                address: "newAddress",
                birthdate: "2000-01-01"
            };
            const updatedUser = { username, ...updateUser };
    
            jest.spyOn(UserController.prototype, "updateUserInfo").mockResolvedValueOnce(updatedUser);
            const response = await request(app).patch(`${baseURL}/${username}`).send(updateUser);
    
            expect(response.status).toBe(200);
            expect(response.body).toEqual(updatedUser);
            expect(UserController.prototype.updateUserInfo).toHaveBeenCalledTimes(1);
            expect(UserController.prototype.updateUserInfo).toHaveBeenCalledWith(
                expect.any(Object),
                updateUser.name,
                updateUser.surname,
                updateUser.address,
                updateUser.birthdate,
                username
            );
        });
    
        test("It should return 403 if non-admin user tries to update another user's info", async () => {
            authServiceMock.isLoggedIn.mockImplementation((req, res, next) => {
                req.user = { role: 'Customer', username: 'nonAdminUser' };
                next();
            });
    
            const username = "testUser";
            const updateUser = {
                name: "newName",
                surname: "newSurname",
                address: "newAddress",
                birthdate: "2000-01-01"
            };
    
            const response = await request(app).patch(`${baseURL}/${username}`).send(updateUser);
            expect(response.status).toBe(403);
            expect(UserController.prototype.updateUserInfo).not.toHaveBeenCalled();
        });
    
        test("It should return 400 if any required field is missing", async () => {
            const username = "testUser";
            const invalidUpdateUser = {
                name: "",
                surname: "newSurname",
                address: "newAddress",
                birthdate: "2000-01-01"
            };
    
            const response = await request(app).patch(`${baseURL}/${username}`).send(invalidUpdateUser);
            expect(response.status).toBe(400);
            expect(UserController.prototype.updateUserInfo).not.toHaveBeenCalled();
        });
    
        test("It should return 400 if birthdate is invalid", async () => {
            const username = "testUser";
            const invalidUpdateUser = {
                name: "newName",
                surname: "newSurname",
                address: "newAddress",
                birthdate: "invalid-date"
            };
    
            const response = await request(app).patch(`${baseURL}/${username}`).send(invalidUpdateUser);
            expect(response.status).toBe(400);
            expect(UserController.prototype.updateUserInfo).not.toHaveBeenCalled();
        });
    
        test("It should allow admin user to update another user's info", async () => {
            const username = "testUser";
            const updateUser = {
                name: "newName",
                surname: "newSurname",
                address: "newAddress",
                birthdate: "2000-01-01"
            };
            const updatedUser = { username, ...updateUser };
    
            jest.spyOn(UserController.prototype, "updateUserInfo").mockResolvedValueOnce(updatedUser);
            const response = await request(app).patch(`${baseURL}/${username}`).send(updateUser);
    
            expect(response.status).toBe(200);
            expect(response.body).toEqual(updatedUser);
            expect(UserController.prototype.updateUserInfo).toHaveBeenCalledTimes(1);
            expect(UserController.prototype.updateUserInfo).toHaveBeenCalledWith(
                expect.any(Object),
                updateUser.name,
                updateUser.surname,
                updateUser.address,
                updateUser.birthdate,
                username
            );
        });
    });

});