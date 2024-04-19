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
    -   [Use case diagram](#use-case-diagram)
        -   [Use case 1, UC1](#use-case-1-uc1)
            -   [Scenario 1.1](#scenario-11)
            -   [Scenario 1.2](#scenario-12)
            -   [Scenario 1.x](#scenario-1x)
        -   [Use case 2, UC2](#use-case-2-uc2)
        -   [Use case x, UCx](#use-case-x-ucx)
-   [Glossary](#glossary)
-   [System Design](#system-design)
-   [Deployment Diagram](#deployment-diagram)

# Informal description

EZElectronics (read EaSy Electronics) is a software application designed to help managers of electronics stores to manage their products and offer them to customers through a dedicated website. Managers can assess the available products, record new ones, and confirm purchases. Customers can see available products, add them to a cart and see the history of their past purchases.

The improved version allows customers to pay for their orders, and to receive them at home.

# Stakeholders

| Stakeholder name |                                           Description                                           |
| :--------------: | :---------------------------------------------------------------------------------------------: |
|     Manager      |                                               V1                                                |
|     Customer     |                                               V1                                                |
|    Developer     |                                               V1                                                |
|   Store owner    |                                               V1                                                |
|  Payment system  | The system that allows customers to pay online, and allows the payment to reach the store owner |
| Shipment company | Collects the customers' orders from the shop, and delievers them to the address of the customer |

# Context Diagram and interfaces

## Context Diagram

![Context diagram](RequirementsV2/Context%20diagram.png)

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
| FR1                                         | Handle customer payment                                                     |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; FR1.1  | Start payment                                                               |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; FR1.2  | Apply promotions/rewards based on customer profile                          |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; FR1.3  | Display total value of the cart to the customer                             |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; FR1.4  | Provide options for split payment (in multiple times, or cash+card, etc.)   |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; FR1.5  | Handle cash payment                                                         |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; FR1.6  | Handle card payment                                                         |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; FR1.7  | Handle PayPal payment                                                       |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; FR1.8  | Display fidelity points gained to customer                                  |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; FR1.9  | End payment                                                                 |
| FR2                                         | Handle delivery                                                             |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; FR2.1  | Enter delivery address and customer info                                    |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; FR2.2  | Enter billing address                                                       |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; FR2.3  | Choose a delivery type (normal, express, etc.)                              |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; FR2.4  | Estimate delivery time                                                      |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; FR2.5  | Propose package insurance options                                           |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; FR2.6  | Track delivery status with GPS                                              |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; FR2.7  | Provide real-time updates via SMS or email (e.g. "Leaving warehouse", etc.) |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; FR2.8  | Modify delivery address or date after ordering                              |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; FR2.9  | Confirm delivery                                                            |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; FR2.10 | Give feedback/rating                                                        |
| FR3                                         | Manage stock                                                                |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; FR3.1  | Display stock for a particular product                                      |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; FR3.2  | Display products with currently low stocks                                  |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; FR3.3  | Display products with high demand                                           |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; FR3.4  | Display stock predictions for a particular product                          |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; FR3.5  | Display stock history for a particular product                              |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; FR3.6  | Display sales history for a particular product                              |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; FR3.7  | Provide data analysis features for sales trends                             |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; FR3.8  | Order a particular product                                                  |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; FR3.9  | Set up recurrent ordering for an always highly demanded product             |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; FR3.10 | Automate stock reordering (or just alerts) based on predefined threshold    |
| FR4                                         | Handle customer support/service                                             |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; FR4.1  | Provide FAQ                                                                 |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; FR4.2  | Provide AI chatbot to help                                                  |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; FR4.3  | Provide ticketing system                                                    |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; FR4.4  | Provide live chat service                                                   |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; FR4.5  | Display customer order history                                              |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; FR4.6  | Handle returns                                                              |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; FR4.6  | Handle cancellations                                                        |

## Non Functional Requirements

|  ID   |      Type       | Description                                                                                                  | Refers to                            |
| :---: | :-------------: | :----------------------------------------------------------------------------------------------------------- | :----------------------------------- |
| NFR1  |   Efficiency    | Payment confirmation should take less than 1s                                                                | FR 1.5, 1.6, 1.7                     |
| NFR2  |   Efficiency    | Statistics on products should be computed in less than 1s                                                    | FR 3.1, 3.2, 3.3, 3.4, 3.5, 3.6, 3.7 |
| NFR3  |   Efficiency    | FAQs should include the top 90% asked questions                                                              | FR 4.1                               |
| NFR4  |   Efficiency    | Only 10% of chatbot users should be forwarded to live chat/ticketing (all the others must be happy)          | FR 4.2                               |
| NFR5  |   Efficiency    | Manual help should respond (via ticket, or schedule an appointment) in at most 1 working day                 | FR 4.3, 4.4                          |
| NFR6  | Maintainability | Adding a new product to the stock should take no longer than the time required to fill all its details       | FR 3                                 |
| NFR7  |   Portability   | Adding a new payment system or updating the API of an existing one should take no longer than 2 man-weeks    | FR 1                                 |
| NFR8  |   Reliability   | All services should be operational for at least 95% of the whole website uptime                              | FR 1, 2, 3, 4                        |
| NFR9  |   Scalability   | At any time, all services should be able to witstand a sudden increase of 10% of the average number of users | FR 1, 2, 3, 4                        |
| NFR10 |    Security     | Payment data should be secured according to the current law at any time                                      | FR 1.5, 1.6, 1.7                     |
| NFR11 |    Security     | Automatic stck reordering should have a maximum, to avoid extremely large orders made by mistake             | FR 3.8, 3.9                          |
| NFR12 |    Usability    | No learning time for payment methods, if user has already used them on other websites                        | FR 1.4, 1.5, 1.6, 1.7                |
| NFR13 |    Usability    | No learning time for delivery, if user has already used them on other websites                               | FR 2                                 |
| NFR14 |    Usability    | Store owner should be proficient in managing stock after 1 week of usage                                     | FR 3                                 |
| NFR15 |    Usability    | Customer support should be intuitive, no learning time required to use it                                    | FR 4                                 |

# Use case diagram and use cases

## Use case diagram

\<define here UML Use case diagram UCD summarizing all use cases, and their relationships>

\<next describe here each use case in the UCD>

### Use case 1, UC1

| Actors Involved  |                                                                      |
| :--------------: | :------------------------------------------------------------------: |
|   Precondition   | \<Boolean expression, must evaluate to true before the UC can start> |
|  Post condition  |  \<Boolean expression, must evaluate to true after UC is finished>   |
| Nominal Scenario |         \<Textual description of actions executed by the UC>         |
|     Variants     |                      \<other normal executions>                      |
|    Exceptions    |                        \<exceptions, errors >                        |

##### Scenario 1.1

\<describe here scenarios instances of UC1>

\<a scenario is a sequence of steps that corresponds to a particular execution of one use case>

\<a scenario is a more formal description of a story>

\<only relevant scenarios should be described>

|  Scenario 1.1  |                                                                            |
| :------------: | :------------------------------------------------------------------------: |
|  Precondition  | \<Boolean expression, must evaluate to true before the scenario can start> |
| Post condition |  \<Boolean expression, must evaluate to true after scenario is finished>   |
|     Step#      |                                Description                                 |
|       1        |                                                                            |
|       2        |                                                                            |
|      ...       |                                                                            |

##### Scenario 1.2

##### Scenario 1.x

### Use case 2, UC2

..

### Use case x, UCx

..

# Glossary

\<use UML class diagram to define important terms, or concepts in the domain of the application, and their relationships>

\<concepts must be used consistently all over the document, ex in use cases, requirements etc>

# System Design

\<describe here system design>

\<must be consistent with Context diagram>

# Deployment Diagram

\<describe here deployment diagram >
