# Requirements Document - current EZElectronics

Date:

Version: V1 - description of EZElectronics in CURRENT form (as received by teachers)

| Version number | Change |
| :------------: | :----: |
|                |        |

# Contents

- [Requirements Document - current EZElectronics](#requirements-document---current-ezelectronics)
- [Contents](#contents)
- [Informal description](#informal-description)
- [Stakeholders](#stakeholders)
- [Context Diagram and interfaces](#context-diagram-and-interfaces)
  - [Context Diagram](#context-diagram)
  - [Interfaces](#interfaces)
- [Stories and personas](#stories-and-personas)
- [Functional and non functional requirements](#functional-and-non-functional-requirements)
  - [Functional Requirements](#functional-requirements)
  - [Non Functional Requirements](#non-functional-requirements)
- [Use case diagram and use cases](#use-case-diagram-and-use-cases)
  - [Use case diagram](#use-case-diagram)
    - [Use case 1: Sign up](#use-case-1-sign-up)
      - [Scenario 1.1: Customer creates account successfully](#scenario-11-customer-creates-account-successfully)
      - [Scenario 1.2: Customer account creation fails](#scenario-12-customer-account-creation-fails)
    - [Use case 2: Authentication](#use-case-2-authentication)
      - [Scenario 2.1: User logs in successfully](#scenario-21-user-logs-in-successfully)
      - [Scenario 2.2: User log in fails](#scenario-22-user-log-in-fails)
    - [Use case 3: Manage products](#use-case-3-manage-products)
      - [Scenario 3.1: Manager adds a product](#scenario-31-manager-adds-a-product)
      - [Scenario 3.2: Manager deletes a product](#scenario-32-manager-deletes-a-product)
      - [Scenario 3.3: Manager marks a product as sold](#scenario-33-manager-marks-a-product-as-sold)
    - [Use case 4: View order history](#use-case-4-view-order-history)
      - [Scenario 4.1: Customer views the order history](#scenario-41-customer-views-the-order-history)
    - [Use case 5: Checkout](#use-case-5-checkout)
      - [Scenario 5.1: Customer pays the cart successfully](#scenario-51-customer-pays-the-cart-successfully)
      - [Scenario 5.2: Customer fails to pay the cart](#scenario-52-customer-fails-to-pay-the-cart)
    - [Use case 6: Retrieve products](#use-case-6-retrieve-products)
      - [Scenario 6.1: Customer retrieves products by category](#scenario-61-customer-retrieves-products-by-category)
      - [Scenario 6.2: Customer retrieves products by model](#scenario-62-customer-retrieves-products-by-model)
      - [Scenario 6.3: Customer retrieve a specific product](#scenario-63-customer-retrieve-a-specific-product)
    - [Use case 7: Exit the system](#use-case-7-exit-the-system)
      - [Scenario 7.1: User logs out](#scenario-71-user-logs-out)
- [Glossary](#glossary)
- [System Design](#system-design)
- [Deployment Diagram](#deployment-diagram)

# Informal description

EZElectronics (read EaSy Electronics) is a software application designed to help managers of electronics stores to manage their products and offer them to customers through a dedicated website. Managers can assess the available products, record new ones, and confirm purchases. Customers can see available products, add them to a cart and see the history of their past purchases.

# Stakeholders

| Stakeholder name |                             Description                              |
|:----------------:|:--------------------------------------------------------------------:|
|     Customer     |   The person who interacts with the website in order to order items  |
|     Manager      |    The person who manages the website products, stocks and orders    |
|   Store owner    |               The person who owns an electronic store                |
|    Developer     | The person who develops features, maintains the website and fix bugs |


# Context Diagram and interfaces

## Context Diagram

![ContextDiagram.png](RequirementsV1%2FContextDiagram.png)

## Interfaces

|  Actor   | Logical Interface |     Physical Interface     |
|:--------:|:-----------------:|:--------------------------:|
| Customer |      Website      | Screen, mouse and keyboard |
| Manager  |      Website      | Screen, mouse and keyboard |

# Stories and personas

\<A Persona is a realistic impersonation of an actor. Define here a few personas and describe in plain text how a persona interacts with the system>

\<Persona is-an-instance-of actor>

\<stories will be formalized later as scenarios in use cases>

# Functional and non functional requirements

## Functional Requirements

|  ID   |                 Description                  |
|:-----:|:--------------------------------------------:|
|  FR1  |               Manage products                |
| FR1.1 |                Add a product                 |
| FR1.2 |               Delete a product               |
| FR1.3 |          Retrieve specific product           |
| FR1.4 |            Retrieve all products             |
| FR1.5 |   Retrieve products of a specific category   |
| FR1.6 |    Retrieve products of a specific model     |
| FR1.7 |      Increase products in the inventory      |
| FR1.8 |      Decrease products in the inventory      |
| FR1.9 |             Delete all products              |
|  FR2  |            Manage user's account             |
| FR2.1 |         Create a user for each role          |
| FR2.2 |         Delete a user for each role          |
| FR2.3 | Retrieve specific user information(session)  |
| FR2.4 |              Retrieve all users              |
| FR2.5 |      Retrieve users of a specific role       |
| FR2.6 |                Perform login                 |
| FR2.7 |               Perform  logout                |
| FR2.8 |               Delete all users               |
|  FR3  |              Manage user's cart              |
| FR3.1 |          Add product to user's cart          |
| FR3.2 |       Remove product from user's cart        |
| FR3.3 |   Retrieve history for all purchased carts   |
| FR3.4 |    Compute cart cost and perform checkout    |
| FR3.5 |        Retrieve current cart details         |
| FR3.6 |               Delete all carts               |


## Non Functional Requirements

|  ID   | Type (efficiency, reliability, ..) |                                                                         Description                                                                         | Refers to  |
|:-----:|:----------------------------------:|:-----------------------------------------------------------------------------------------------------------------------------------------------------------:|:----------:|
| NFR1  |             Efficiency             |                                                Requests should not take than more than 1 second to complete                                                 | FR 1, 2, 3 |
| NFR2  |             Efficiency             |                                    The percentage of errors for API calls should not exceed 0.5% over a span of one week                                    | FR 1, 2, 3 |
| NFR3  |            Portability             |                       The web-based interface should be compatible with popular web browsers such as Chrome, Safari, Mozilla and Edge                       | FR 1, 2, 3 |
| NFR4  |            Reliability             |                                                                Website uptime should be 99%                                                                 | FR 1, 2, 3 |
| NFR5  |            Scalability             |                 The system should be designed to scale horizontally by adding more servers to handle increased load as the user base grows                  | FR 1, 2, 3 |
| NFR6  |              Security              |                                                 User's credentials should be stored with proper encryption                                                  |   FR 2.1   |
| NFR7  |             Usability              | The user interface should be user-friendly, requiring less than 2 hours training for managers and zero training for customers to navigate and perform tasks |  FR 1, 3   |
| NFR8  |             Usability              |                                               The application should be accessible to users with disabilities                                               |    FR 3    |
| NFR9  |          Maintainability           |                                                             The code should be well-documented                                                              | FR 1, 2, 3 |
| NFR10 |          Maintainability           |                                                            The APIs should use proper versioning                                                            | FR 1, 2, 3 |


# Use case diagram and use cases

## Use case diagram

![UsecaseDiagram.png](RequirementsV1%2FUsecaseDiagram.png)

### Use case 1: Sign up

| Actors Involved  |                                                 Customer                                                  |
|:----------------:|:---------------------------------------------------------------------------------------------------------:|
|   Precondition   |                                     Customer has no previous account                                      |
|  Post condition  |                                                                                                           |
| Nominal Scenario | [Scenario 1.1: Customer creates account successfully](#scenario-11-customer-creates-account-successfully) |
|     Variants     |                                                                                                           |
|    Exceptions    |       [Scenario 1.2: Customer account creation fails](#scenario-12-customer-account-creation-fails)       |

##### Scenario 1.1: Customer creates account successfully

|  Scenario 1.1  |                  Customer creates account successfully                   |
|:--------------:|:------------------------------------------------------------------------:|
|  Precondition  |                     Customer has no previous account                     |
| Post condition |                         Customer has an account                          |
|     Step#      |                               Description                                |
|       1        |                 Customer visits the website sign up page                 |
|       2        | Customer fills up the required fields(name, surname, username, password) |
|       3        |              Customer account passes necessary validations               |
|       4        |                       Customer account is created                        |

##### Scenario 1.2: Customer account creation fails

|  Scenario 1.2  |                                 Customer account creation fails                                 |
|:--------------:|:-----------------------------------------------------------------------------------------------:|
|  Precondition  |                                Customer has no previous account                                 |
| Post condition |                                Customer doesn't have an account                                 |
|     Step#      |                                           Description                                           |
|       1        |                            Customer visits the website sign up page                             |
|       2        |            Customer fills up the required fields(name, surname, username, password)             |
|       3        | Customer account validation fails due to duplicate username or because no password was provided |
|       4        |                             Customer is notified with proper error                              |


### Use case 2: Authentication

| Actors Involved  |                                 Customer, Manager                                 |
|:----------------:|:---------------------------------------------------------------------------------:|
|   Precondition   |                                User has an account                                |
|  Post condition  |                                                                                   |
| Nominal Scenario | [Scenario 2.1: User logs in successfully](#scenario-21-user-logs-in-successfully) |
|     Variants     |                                                                                   |
|    Exceptions    |         [Scenario 2.2: User log in fails](#scenario-22-user-log-in-fails)         |

##### Scenario 2.1: User logs in successfully

|  Scenario 2.1  |         User logs in successfully         |
|:--------------:|:-----------------------------------------:|
|  Precondition  |            User has an account            |
| Post condition |        User can access the system         |
|     Step#      |                Description                |
|       1        | Customer visits the website sign in page  |
|       2        | Customer enters their username & password |
|       3        |      Customer credentials is correct      |
|       4        |           Customer is logged in           |

##### Scenario 2.2: User log in fails

|  Scenario 2.2  |             User log in fails             |
|:--------------:|:-----------------------------------------:|
|  Precondition  |            User has an account            |
| Post condition |      User can not access the system       |
|     Step#      |                Description                |
|       1        | Customer visits the website sign in page  |
|       2        | Customer enters their username & password |
|       3        |           Customer log in fails           |
|       4        |  Customer is notified with proper error   |


### Use case 3: Manage products

| Actors Involved  |                                                                                                                            Manager                                                                                                                            |
|:----------------:|:-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------:|
|   Precondition   |                                                                                                            Manager has an account and is logged in                                                                                                            |
|  Post condition  |                                                                                                                                                                                                                                                               |
| Nominal Scenario | [Scenario 3.1: Manager adds a product](#scenario-31-manager-adds-a-product), [Scenario 3.2: Manager deletes a product](#scenario-32-manager-deletes-a-product), [Scenario 3.3: Manager marks a product as sold](#scenario-33-manager-marks-a-product-as-sold) |
|     Variants     |                                                                                                                                                                                                                                                               |
|    Exceptions    |                                                                                                                                                                                                                                                               |

##### Scenario 3.1: Manager adds a product

|  Scenario 3.1  |         Manager adds a product          |
|:--------------:|:---------------------------------------:|
|  Precondition  | Manager has an account and is logged in |
| Post condition |   New product is added to the system    |
|     Step#      |               Description               |
|       1        |          Manager is logged in           |
|       2        |  Manager visits the "add product" page  |
|       3        |  Manager fills up the required fields   |
|       4        |        The new product is added         |

##### Scenario 3.2: Manager deletes a product

|  Scenario 3.2  |        Manager deletes a product        |
|:--------------:|:---------------------------------------:|
|  Precondition  | Manager has an account and is logged in |
| Post condition |  A product is removed from the system   |
|     Step#      |               Description               |
|       1        |          Manager is logged in           |
|       2        |      Manager browses product lists      |
|       3        |   Manager select a product to delete    |
|       4        |         The product is deleted          |

##### Scenario 3.3: Manager marks a product as sold

|  Scenario 3.3  |    Manager can mark a product as sold    |
|:--------------:|:----------------------------------------:|
|  Precondition  |           Manager is logged in           |
| Post condition | The product can not be purchased anymore |
|     Step#      |               Description                |
|       1        |           Manager is logged in           |
|       2        |      Manager browses product lists       |
|       3        | Manager select a product to mark as sold |
|       4        |      The product is marked as sold       |


### Use case 4: View order history

| Actors Involved  |                                            Customer                                             |
|:----------------:|:-----------------------------------------------------------------------------------------------:|
|   Precondition   |                              Customer has an account, is logged in                              |
|  Post condition  |                                                                                                 |
| Nominal Scenario | [Scenario 4.1: Customer views the order history](#scenario-41-customer-views-the-order-history) |
|     Variants     |                                                                                                 |
|    Exceptions    |                                                                                                 |

##### Scenario 4.1: Customer views the order history

|  Scenario 4.1  |        Customer views the order history        |
|:--------------:|:----------------------------------------------:|
|  Precondition  |    Customer has an account and is logged in    |
| Post condition | Customer can view all their previous purchases |
|     Step#      |                  Description                   |
|       1        |             Customer is logged in              |
|       2        |      Customer visits "order history" page      |
|       3        |     Customer browses among previous orders     |


### Use case 5: Checkout

| Actors Involved  |                                               Customer                                                |
|:----------------:|:-----------------------------------------------------------------------------------------------------:|
|   Precondition   |                Customer has an account, is logged in and has a cart which is not paid                 |
|  Post condition  |                                                                                                       |
| Nominal Scenario | [Scenario 5.1: Customer pays the cart successfully](#scenario-51-customer-pays-the-cart-successfully) |
|     Variants     |                                                                                                       |
|    Exceptions    |      [Scenario 5.2: Customer fails to pay the cart](#scenario-52-customer-fails-to-pay-the-cart)      |

##### Scenario 5.1: Customer pays the cart successfully

|  Scenario 5.1  |                     Customer pays the cart successfully                      |
|:--------------:|:----------------------------------------------------------------------------:|
|  Precondition  |            customer is logged in and has a cart which is not paid            |
| Post condition |              customer pays the cart and payment date is logged               |
|     Step#      |                                 Description                                  |
|       1        |                            Customer is logged in                             |
|       2        |           Customer adds at least one products to its current cart            |
|       3        |                  Customer keeps adding product as they wish                  |
|       4        | Customer finishes adding products to its current cart and clicks on checkout |
|       5        |               The total amount of cart products is calculated                |
|       6        | Customer sees the current cart details with the the total amount to be paid  |
|       7        |                       Customer visits the payment page                       |
|       8        |                            Payment is successful                             |
|       9        |                         Customer returns to website                          |

##### Scenario 5.2: Customer fails to pay the cart

|  Scenario 5.2  |                        Customer fails to pay the cart                        |
|:--------------:|:----------------------------------------------------------------------------:|
|  Precondition  |    Customer has an account, is logged in and has a cart which is not paid    |
| Post condition |                             The cart is not paid                             |
|     Step#      |                                 Description                                  |
|       1        |                            Customer is logged in                             |
|       2        |           Customer adds at least one products to its current cart            |
|       3        | Customer finishes adding products to its current cart and clicks on checkout |
|       4        |               The total amount of cart products is calculated                |
|       5        | Customer sees the current cart details with the the total amount to be paid  |
|       6        |                       Customer visits the payment page                       |
|       7        |                                Payment fails                                 |
|       8        |                         Customer returns to website                          |


### Use case 6: Retrieve products

| Actors Involved  |                                                                                                                                                                                Customer                                                                                                                                                                                 |
|:----------------:|:-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------:|
|   Precondition   |                                                                               Customer has an account and is logged in                                                                                                                           Customer has an account and is logged in                                                                               |
|  Post condition  |                                                                                                                                                                                                                                                                                                                                                                         |
| Nominal Scenario |                     [Scenario 6.1: Customer retrieves products by category](#scenario-61-customer-retrieves-products-by-category), [Scenario 6.2: Customer retrieves products by model](#scenario-62-customer-retrieves-products-by-model), [Scenario 6.3: Customer retrieve a specific product](#scenario-63-customer-retrieve-a-specific-product)                     |
|     Variants     |                                                                                                                                                                                                                                                                                                                                                                         |
|    Exceptions    |                                                                                                                                                                                                                                                                                                                                                                         |

##### Scenario 6.1: Customer retrieves products by category

|  Scenario 6.1  |          Customer retrieves products by category           |
|:--------------:|:----------------------------------------------------------:|
|  Precondition  |          Customer has an account and is logged in          |
| Post condition |  A list of products in the specified category is returned  |
|     Step#      |                        Description                         |
|       1        |                   Customer is logged in                    |
|       2        |           Customer filters products by category            |
|       3        | Customer browses among a list of products in that category |

##### Scenario 6.2: Customer retrieves products by model

|  Scenario 6.2  |                Customer retrieves products by model                |
|:--------------:|:------------------------------------------------------------------:|
|  Precondition  |              Customer has an account and is logged in              |
| Post condition |      A list of products with the specified model is returned       |
|     Step#      |                            Description                             |
|       1        |                       Customer is logged in                        |
|       2        |                 Customer filters products by model                 |
|       3        | Customer browses among a list of products with the specified model |

##### Scenario 6.3: Customer retrieve a specific product

|  Scenario 6.3  |   Customer retrieve a specific product   |
|:--------------:|:----------------------------------------:|
|  Precondition  | Customer has an account and is logged in |
| Post condition |     The specific product is returned     |
|     Step#      |               Description                |
|       1        |          Customer is logged in           |
|       2        | Customer searches for a specific product |
|       3        |      The product detail is returned      |


### Use case 7: Exit the system

| Actors Involved  |                     Customer, Manager                     |
|:----------------:|:---------------------------------------------------------:|
|   Precondition   |           User has an account and is logged in            |
|  Post condition  |                                                           |
| Nominal Scenario | [Scenario 7.1: User logs out](#scenario-71-user-logs-out) |
|     Variants     |                                                           |
|    Exceptions    |                                                           |

##### Scenario 7.1: User logs out

|  Scenario 7.1  |              User logs out               |
|:--------------:|:----------------------------------------:|
|  Precondition  |   User has an account and is logged in   |
| Post condition | User no longer have access to the system |
|     Step#      |               Description                |
|       1        |            User is logged in             |
|       2        |              User logs out               |

# Glossary

![Glossary.png](RequirementsV1%2FGlossary.png)

# System Design

\<describe here system design>

\<must be consistent with Context diagram>

# Deployment Diagram

![DeploymentDiagram.png](RequirementsV1%2FDeploymentDiagram.png)
