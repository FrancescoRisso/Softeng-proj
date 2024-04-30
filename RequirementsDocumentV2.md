# Requirements Document - future EZElectronics

Date:

Version: V1 - description of EZElectronics in FUTURE form (as proposed by the team)

| Version number | Change |
| :------------: | :----: |
|                |        |

# Contents

-   [Requirements Document - future EZElectronics](#requirements-document---future-ezelectronics)
-   [Contents](#contents)
-   [Informal description](#informal-description)
-   [Stakeholders](#stakeholders)
-   [Context Diagram and interfaces](#context-diagram-and-interfaces)
    -   [Context Diagram](#context-diagram)
    -   [Interfaces](#interfaces)
-   [Stories and personas](#stories-and-personas)
-   [Functional and non functional requirements](#functional-and-non-functional-requirements)
    -   [Functional Requirements](#functional-requirements)
    -   [Non Functional Requirements](#non-functional-requirements)
-   [Use case diagram and use cases](#use-case-diagram-and-use-cases)
    -   [Use case 1, UC1: Customer starts payment](#use-case-1-uc1-customer-starts-payment)
        -   [Scenario 1.1: Customer has no promotions](#scenario-11-customer-has-no-promotions)
        -   [Scenario 1.2: Customer does not apply promotions](#scenario-12-customer-does-not-apply-promotions)
        -   [Scenario 1.3: Customer applies promotions](#scenario-13-customer-applies-promotions)
        -   [Scenario 1.4: Customer does not proceed to payment](#scenario-14-customer-does-not-proceed-to-payment)
    -   [Use case 2, UC2: Customer pays with chosen payment system](#use-case-2-uc2-customer-pays-with-chosen-payment-system)
        -   [Scenario 2.1: Customer pays via card](#scenario-21-customer-pays-via-card)
        -   [Scenario 2.2: Customer pays via PayPal](#scenario-22-customer-pays-via-paypal)
        -   [Scenario 2.3: Customer pays in cash](#scenario-23-customer-pays-in-cash)
        -   [Scenario 2.4: Payment fails](#scenario-24-payment-fails)
    -   [Use case 3, UC3: Customer tracks and receives the order](#use-case-3-uc3-customer-tracks-and-receives-the-order)
        -   [Scenario 3.1: Customer tracks and receives the order](#scenario-31-customer-tracks-and-receives-the-order)
        -   [Scenario 3.2: Order is not delivered](#scenario-32-order-is-not-delivered)
    -   [Use case 4, UC4: Shop owner manages stock](#use-case-4-uc4-shop-owner-manages-stock)
        -   [Scenario 4.1: Shop owner analyzes statistics about sales](#scenario-41-shop-owner-analyzes-statistics-about-sales)
        -   [Scenario 4.2: Shop owner checks stock and orders products](#scenario-42-shop-owner-checks-stock-and-orders-products)
    -   [Use case 5, UC5: Customer needs support](#use-case-5-uc5-customer-needs-support)
        -   [Scenario 5.1: Customer's problem is solved in the FAQs](#scenario-51-customer-s-problem-is-solved-in-the-faqs)
        -   [Scenario 5.2: Customer's problem is solved by the AI chatbot](#scenario-52-customer-s-problem-is-solved-by-the-ai-chatbot)
        -   [Scenario 5.3: Customer wants ticket support](#scenario-53-customer-wants-ticket-support)
        -   [Scenario 5.4: Customer wants live chat support](#scenario-54-customer-wants-live-chat-support)
-   [Glossary](#glossary)
-   [System Design](#system-design)
-   [Deployment Diagram](#deployment-diagram)

# Informal description

EZElectronics (read EaSy Electronics) is a software application designed to help managers of electronics stores to manage their products and offer them to customers through a dedicated website. Managers can assess the available products, record new ones, and confirm purchases. Customers can see available products, add them to a cart and see the history of their past purchases.

The improved version allows customers to pay for their orders, and to receive them at home.

# Stakeholders

| Stakeholder name |                                           Description                                           |
| :--------------: | :---------------------------------------------------------------------------------------------: |
|     Customer     |                The person who interacts with the website in order to order items                |
|     Manager      |                 The person who manages the website products, stocks and orders                  |
|    Developer     |              The person who develops features, maintains the website and fix bugs               |
|   Store owner    |                             The person who owns an electronic store                             |
|  Payment system  | The system that allows customers to pay online, and allows the payment to reach the store owner |
| Shipment company | Collects the customers' orders from the shop, and delievers them to the address of the customer |

# Context Diagram and interfaces

## Context Diagram

![Context diagram](RequirementsV2/ContextDiagram.png)

## Interfaces

|     Actor      | Logical Interface |     Physical Interface     |
| :------------: | :---------------: | :------------------------: |
|    Manager     |      Website      | Screen, mouse and keyboard |
|    Customer    |      Website      | Screen, mouse and keyboard |
|  Store owner   |      Website      | Screen, mouse and keyboard |
| Payment system |     Bank API      |       Internet link        |

# Stories and personas

\<A Persona is a realistic impersonation of an actor. Define here a few personas and describe in plain text how a persona interacts with the system>

\<Persona is-an-instance-of actor>

\<stories will be formalized later as scenarios in use cases>

# Functional and non functional requirements

## Functional Requirements

| ID                                          | Description                                                                 |
| ------------------------------------------- | --------------------------------------------------------------------------- |
| FR1                                         | Manage products                                                             |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; FR1.1  | Add a product                                                               |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; FR1.2  | Delete a product                                                            |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; FR1.3  | Retrieve specific product                                                   |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; FR1.4  | Retrieve all products                                                       |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; FR1.5  | Retrieve products of a specific category                                    |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; FR1.6  | Retrieve products of a specific model                                       |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; FR1.7  | Increase products in the inventory                                          |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; FR1.8  | Decrease products in the inventory                                          |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; FR1.9  | Delete all products                                                         |
| FR2                                         | Manage user's account                                                       |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; FR2.1  | Create a user for each role                                                 |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; FR2.2  | Delete a user for each role                                                 |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; FR2.3  | Retrieve specific user information (session)                                |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; FR2.4  | Retrieve all users                                                          |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; FR2.5  | Retrieve users of a specific role                                           |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; FR2.6  | Perform login                                                               |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; FR2.7  | Perform logout                                                              |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; FR2.8  | Delete all users                                                            |
| FR3                                         | Manage user's cart                                                          |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; FR3.1  | Add product to user's cart                                                  |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; FR3.2  | Remove product from user's cart                                             |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; FR3.3  | Retrieve history for all purchased carts                                    |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; FR3.4  | Compute cart cost and perform checkout                                      |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; FR3.5  | Retrieve current cart details                                               |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; FR3.6  | Delete all carts                                                            |
| FR4                                         | Handle customer payment                                                     |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; FR4.1  | Start payment                                                               |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; FR4.2  | Apply promotions/rewards based on customer profile                          |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; FR4.3  | Display total value of the cart to the customer                             |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; FR4.4  | Provide options for split payment (in multiple times, or cash+card, etc.)   |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; FR4.5  | Handle cash payment                                                         |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; FR4.6  | Handle card payment                                                         |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; FR4.7  | Handle PayPal payment                                                       |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; FR4.8  | Display fidelity points gained to customer                                  |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; FR4.9  | End payment                                                                 |
| FR5                                         | Handle delivery                                                             |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; FR5.1  | Enter delivery address and customer info                                    |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; FR5.2  | Enter billing address                                                       |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; FR5.3  | Choose a delivery type (normal, express, etc.)                              |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; FR5.4  | Estimate delivery time                                                      |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; FR5.5  | Propose package insurance options                                           |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; FR5.6  | Track delivery status with GPS                                              |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; FR5.7  | Provide real-time updates via SMS or email (e.g. "Leaving warehouse", etc.) |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; FR5.8  | Modify delivery address or date after ordering                              |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; FR5.9  | Confirm delivery                                                            |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; FR5.10 | Give feedback/rating                                                        |
| FR6                                         | Manage stock                                                                |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; FR6.1  | Display stock for a particular product                                      |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; FR6.2  | Display products with currently low stocks                                  |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; FR6.3  | Display products with high demand                                           |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; FR6.4  | Display stock predictions for a particular product                          |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; FR6.5  | Display stock history for a particular product                              |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; FR6.6  | Display sales history for a particular product                              |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; FR6.7  | Provide data analysis features for sales trends                             |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; FR6.8  | Order a particular product                                                  |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; FR6.9  | Set up recurrent ordering for an always highly demanded product             |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; FR6.10 | Automate stock reordering (or just alerts) based on predefined threshold    |
| FR7                                         | Handle customer support/service                                             |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; FR7.1  | Provide FAQ                                                                 |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; FR7.2  | Provide AI chatbot to help                                                  |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; FR7.3  | Provide ticketing system                                                    |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; FR7.4  | Provide live chat service                                                   |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; FR7.5  | Display customer order history                                              |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; FR7.6  | Handle returns                                                              |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; FR7.6  | Handle cancellations                                                        |

## Non Functional Requirements

|  ID   |      Type       | Description                                                                                                      | Refers to                            |
| :---: | :-------------: | :--------------------------------------------------------------------------------------------------------------- | :----------------------------------- |
| NFR1  |   Efficiency    | Payment confirmation should take less than 1s                                                                    | FR 1.5, 1.6, 1.7                     |
| NFR2  |   Efficiency    | Statistics on products should be computed in less than 1s                                                        | FR 3.1, 3.2, 3.3, 3.4, 3.5, 3.6, 3.7 |
| NFR3  |   Efficiency    | FAQs should include the top 90% asked questions                                                                  | FR 4.1                               |
| NFR4  |   Efficiency    | Only 10% of chatbot customers should be forwarded to live chat/ticketing (all the others must be happy)          | FR 4.2                               |
| NFR5  |   Efficiency    | Manual help should respond via ticket in at most 1 working day                                                   | FR 4.3                               |
| NFR6  | Maintainability | Adding a new product to the stock should take no longer than the time required to fill all its details           | FR 3                                 |
| NFR7  |   Portability   | Adding a new payment system or updating the API of an existing one should take no longer than 2 man-weeks        | FR 1                                 |
| NFR8  |   Reliability   | All services should be operational for at least 95% of the whole website uptime                                  | FR 1, 2, 3, 4                        |
| NFR9  |   Scalability   | At any time, all services should be able to witstand a sudden increase of 10% of the average number of customers | FR 1, 2, 3, 4                        |
| NFR10 |    Security     | Payment data should be secured according to the current law at any time                                          | FR 1.5, 1.6, 1.7                     |
| NFR11 |    Security     | Automatic stck reordering should have a maximum, to avoid extremely large orders made by mistake                 | FR 3.8, 3.9                          |
| NFR12 |    Usability    | No learning time for payment methods, if customer has already used them on other websites                        | FR 1.4, 1.5, 1.6, 1.7                |
| NFR13 |    Usability    | No learning time for delivery, if customer has already used them on other websites                               | FR 2                                 |
| NFR14 |    Usability    | Store owner should be proficient in managing stock after 1 week of usage                                         | FR 3                                 |
| NFR15 |    Usability    | Customer support should be intuitive, no learning time required to use it                                        | FR 4                                 |

# Use case diagram and use cases

## Use case diagram

\<define here UML Use case diagram UCD summarizing all use cases, and their relationships>

\<next describe here each use case in the UCD>

### Use case 1, UC1: Customer starts payment

| Actors involved  | Customer                                                                                                                                                                                   |
| :--------------: | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|   Precondition   | Customer is logged in and has a cart with at least a product                                                                                                                               |
|  Post condition  |                                                                                                                                                                                            |
| Nominal Scenario | [Scenario 1.1: Customer has no promotions](#scenario-11-customer-has-no-promotions)                                                                                                        |
|     Variants     | [Scenario 1.2: Customer does not apply promotions](#scenario-12-customer-does-not-apply-promotions), [Scenario 1.3: Customer applies promotions](#scenario-13-customer-applies-promotions) |
|    Exceptions    | [Scenario 1.4: Customer does not proceed to payment](#scenario-14-customer-does-not-proceed-to-payment)                                                                                    |

##### Scenario 1.1: Customer has no promotions

|  Scenario 1.1  | Customer has no promotions                                   |
| :------------: | :----------------------------------------------------------- |
|  Precondition  | Customer is logged in and has a cart with at least a product |
| Post condition | Customer procedes to the chosen payment system               |
|     Step#      | Description                                                  |
|       1        | Customer goes to check out its cart                          |
|       2        | System shows that no promotions are available                |
|       3        | System shows the final price of the cart                     |
|       4        | System displays all the available payment methods            |
|       5        | Customer procedes to pay with the chosen payment method      |

##### Scenario 1.2: Customer does not apply promotions

|  Scenario 1.2  | Customer does not apply promotions                           |
| :------------: | :----------------------------------------------------------- |
|  Precondition  | Customer is logged in and has a cart with at least a product |
| Post condition | Customer procedes to the chosen payment system               |
|     Step#      | Description                                                  |
|       1        | Customer goes to check out its cart                          |
|       2        | System shows the available promotions                        |
|       3        | Customer does not apply promotions                           |
|       4        | System shows the full price of the cart                      |
|       5        | System displays all the available payment methods            |
|       6        | Customer procedes to pay with the chosen payment method      |

##### Scenario 1.3: Customer applies promotions

|  Scenario 1.3  | Customer applies promotions                                                |
| :------------: | :------------------------------------------------------------------------- |
|  Precondition  | Customer is logged in and has a cart with at least a product               |
| Post condition | Customer procedes to the chosen payment system                             |
|     Step#      | Description                                                                |
|       1        | Customer goes to check out its cart                                        |
|       2        | System shows the available promotions                                      |
|       3        | Customer applies some promotions                                           |
|       4        | System shows the discounted price of the cart                              |
|       5        | System removes the used promotions from the ones available to the customer |
|       6        | System displays all the available payment methods                          |
|       7        | Customer procedes to pay with the chosen payment method                    |

##### Scenario 1.4: Customer does not proceed to payment

|  Scenario 1.4  | Customer does not proceed to payment                         |
| :------------: | :----------------------------------------------------------- |
|  Precondition  | Customer is logged in and has a cart with at least a product |
| Post condition | Customer undoes all the preparation of the payment           |
|     Step#      | Description                                                  |
|       1        | Customer goes to check out its cart                          |
|       2        | System shows the available promotions                        |
|       3        | Customer aborts the payment                                  |

### Use case 2, UC2: Customer pays with chosen payment system

| Actors involved  | Customer                                                                                                                                                   |
| :--------------: | :--------------------------------------------------------------------------------------------------------------------------------------------------------- |
|   Precondition   | Customer pays with chosen payment system                                                                                                                   |
|  Post condition  |                                                                                                                                                            |
| Nominal Scenario | [Scenario 2.1: Customer pays via card](#scenario-21-customer-pays-via-card)                                                                                |
|     Variants     | [Scenario 2.2: Customer pays via PayPal](#scenario-22-customer-pays-via-paypal), [Scenario 2.3: Customer pays in cash](#scenario-23-customer-pays-in-cash) |
|    Exceptions    | [Scenario 2.4: Payment fails](#scenario-24-payment-fails)                                                                                                  |

##### Scenario 2.1: Customer pays via card

|  Scenario 2.1  | Customer pays via card                      |
| :------------: | :------------------------------------------ |
|  Precondition  | Customer starts payment with option "card"  |
| Post condition | Order is sent                               |
|     Step#      | Description                                 |
|       1        | Customer inserts the card details           |
|       2        | System negotiates the payment with the bank |
|       3        | System receives payment from the bank       |
|       4        | Order is sent                               |

##### Scenario 2.2: Customer pays via PayPal

|  Scenario 2.2  | Customer pays via PayPal                          |
| :------------: | :------------------------------------------------ |
|  Precondition  | Customer starts payment with option "PayPal"      |
| Post condition | Order is sent                                     |
|     Step#      | Description                                       |
|       1        | Customer logs in with its PayPal account          |
|       2        | System negotiates the payment with the PayPal API |
|       3        | System receives payment from PayPal               |
|       4        | Order is sent                                     |

##### Scenario 2.3: Customer pays in cash

|  Scenario 2.3  | Customer pays in cash                                     |
| :------------: | :-------------------------------------------------------- |
|  Precondition  | Customer starts payment with option "cash"                |
| Post condition | Order is given to the customer                            |
|     Step#      | Description                                               |
|       1        | System generates a QR code for the cart                   |
|       2        | Customer goes to the physical shop and pays for the order |
|       3        | Store owner gives the products to the customer            |

##### Scenario 2.4: Payment fails

|  Scenario 2.4  | Payment fails                                           |
| :------------: | :------------------------------------------------------ |
|  Precondition  | Customer starts payment with a specific payment mode    |
| Post condition | Cart payment is undone, all used discounts are restored |
|     Step#      | Description                                             |
|       1        | Customer or payment system block the payment            |

### Use case 3, UC3: Customer tracks and receives the order

| Actors involved  | Customer                                                                                                    |
| :--------------: | :---------------------------------------------------------------------------------------------------------- |
|   Precondition   | Customer is logged in, and has a order which is being delivered                                             |
|  Post condition  |                                                                                                             |
| Nominal Scenario | [Scenario 3.1: Customer tracks and receives the order](#scenario-31-customer-tracks-and-receives-the-order) |
|     Variants     |                                                                                                             |
|    Exceptions    | [Scenario 3.2: Order is not delivered](#scenario-32-order-is-not-delivered)                                 |

##### Scenario 3.1: Customer tracks and receives the order

|  Scenario 3.1  | Customer tracks and receives the order                              |
| :------------: | :------------------------------------------------------------------ |
|  Precondition  | Customer is logged in, and has a order which is being delivered     |
| Post condition | Customer receives its order                                         |
|     Step#      | Description                                                         |
|       1        | Customer checks the expected delivery time                          |
|       2        | Customer checks where its order is                                  |
|       3        | Order leaves the shop                                               |
|       4        | System sends a message to the customer saying "order left the shop" |
|       5        | Order is delivered to the customer                                  |
|       6        | System sends a message to the customer saying "order delivered"     |
|       7        | Customer confirms to have received the order                        |

##### Scenario 3.2: Order is not delivered

|  Scenario 3.2  | Order is not delivered                                                       |
| :------------: | :--------------------------------------------------------------------------- |
|  Precondition  | Customer is logged in, and has a order which is being delivered              |
| Post condition | Order is not delivered, customer receives a refund                           |
|     Step#      | Description                                                                  |
|       1        | The shipment company cannot deliver the order                                |
|       2        | Shipment company returns the order at the shop                               |
|       3        | System sends a message to the customer saying "order could not be delivered" |
|       4        | System refunds the customer                                                  |
|       5        | System sends a message to the customer saying "you have been refunded"       |

### Use case 4, UC4: Shop owner manages stock

| Actors involved  | Shop owner                                                                                                            |
| :--------------: | :-------------------------------------------------------------------------------------------------------------------- |
|   Precondition   | Shop owner is logged in                                                                                               |
|  Post condition  |                                                                                                                       |
| Nominal Scenario | [Scenario 4.1: Shop owner analyzes statistics about sales](#scenario-41-shop-owner-analyzes-statistics-about-sales)   |
|     Variants     | [Scenario 4.2: Shop owner checks stock and orders products](#scenario-42-shop-owner-checks-stock-and-orders-products) |
|    Exceptions    |                                                                                                                       |

##### Scenario 4.1: Shop owner analyzes statistics about sales

|  Scenario 4.1  | Shop owner analyzes statistics about sales                               |
| :------------: | :----------------------------------------------------------------------- |
|  Precondition  | Shop owner is logged in                                                  |
| Post condition | Shop owner has a clear view of the sales statistics                      |
|     Step#      | Description                                                              |
|       1        | Shop owner checks sales history for the most and least sold products     |
|       2        | Shop owner checks sales predictions for the most and least sold products |

##### Scenario 4.2: Shop owner checks stock and orders products

|  Scenario 4.2  | Shop owner checks stock and orders products                                    |
| :------------: | :----------------------------------------------------------------------------- |
|  Precondition  | Shop owner is logged in                                                        |
| Post condition | Shop owner has ordered some products                                           |
|     Step#      | Description                                                                    |
|       1        | Shop owner checks stock for all products sold on the website                   |
|       2        | Shop owner orders the products that are running low                            |
|       3        | Shop owner orders the products that are forcasted to run out in the next month |
|       4        | Shop owner sets up some recurrent products                                     |

### Use case 5, UC5: Customer needs support

| Actors involved  | Customer                                                                                                                                                                                                                                                                                                                |
| :--------------: | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|   Precondition   | Customer is logged in                                                                                                                                                                                                                                                                                                   |
|  Post condition  |                                                                                                                                                                                                                                                                                                                         |
| Nominal Scenario | [Scenario 5.1: Customer's problem is solved in the FAQs](#scenario-51-customer-s-problem-is-solved-in-the-faqs)                                                                                                                                                                                                         |
|     Variants     | [Scenario 5.2: Customer's problem is solved by the AI chatbot](#scenario-52-customer-s-problem-is-solved-by-the-ai-chatbot), [Scenario 5.3: Customer wants ticket support](#scenario-53-customer-wants-ticket-support), [Scenario 5.4: Customer wants live chat support](#scenario-54-customer-wants-live-chat-support) |
|    Exceptions    |                                                                                                                                                                                                                                                                                                                         |

##### Scenario 5.1: Customer's problem is solved in the FAQs

|  Scenario 5.1  | Customer's problem is solved in the FAQs                       |
| :------------: | :------------------------------------------------------------- |
|  Precondition  | Customer is logged in                                          |
| Post condition | Customer's problem is solved by FAQs                           |
|     Step#      | Description                                                    |
|       1        | Customer wants to know how much time he has for doing a return |
|       2        | Customer searches within the FAQs                              |
|       3        | The FAQs contain the answer: 30 days                           |

##### Scenario 5.2: Customer's problem is solved by the AI chatbot

|  Scenario 5.2  | Customer's problem is solved by the AI chatbot                        |
| :------------: | :-------------------------------------------------------------------- |
|  Precondition  | Customer is logged in                                                 |
| Post condition | Customer's problem is solved by the chatbot                           |
|     Step#      | Description                                                           |
|       1        | Customer wants to buy a product in the shop, but cannot find it       |
|       2        | Customer asks the AI chatbot where to find the product in the website |
|       3        | AI chatbot replies with the correct category                          |
|       4        | Customer adds the product to the cart                                 |

##### Scenario 5.3: Customer wants ticket support

|  Scenario 5.3  | Customer wants ticket support                                       |
| :------------: | :------------------------------------------------------------------ |
|  Precondition  | Customer is logged in                                               |
| Post condition | Customer's problem is solved via ticket                             |
|     Step#      | Description                                                         |
|       1        | Customer asks the AI chatbot if he can cancel a pending order       |
|       2        | AI chatbot replies that it cannot handle cancellations              |
|       3        | AI chatbot proposes to either open a ticket, or request a live chat |
|       4        | Customer opens a ticket                                             |
|       5        | Shop owner cancels the order                                        |
|       6        | Shop owner replies to the ticket to notify the customer             |

##### Scenario 5.4: Customer wants live chat support

|  Scenario 5.4  | Customer wants live chat support                                         |
| :------------: | :----------------------------------------------------------------------- |
|  Precondition  | Customer is logged in                                                    |
| Post condition | Customer's problem is solved via live chat                               |
|     Step#      | Description                                                              |
|       1        | Customer has received a faulty product                                   |
|       2        | Customer asks the AI chatbot if he can return the product                |
|       3        | AI chatbot replies that it cannot handle returns                         |
|       4        | AI chatbot proposes to either open a ticket, or request a live chat      |
|       5        | Customer opens live chat, attaching pictures of the faulty product       |
|       6        | Shop owner replies to the customer instructing how to return the product |

# Glossary

\<use UML class diagram to define important terms, or concepts in the domain of the application, and their relationships>

\<concepts must be used consistently all over the document, ex in use cases, requirements etc>

# System Design

\<describe here system design>

\<must be consistent with Context diagram>

# Deployment Diagram

\<describe here deployment diagram >
