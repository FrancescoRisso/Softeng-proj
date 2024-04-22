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
    - [Use case 1, UC1](#use-case-1-uc1)
      - [Scenario 1.1](#scenario-11)
      - [Scenario 1.2](#scenario-12)
      - [Scenario 1.x](#scenario-1x)
    - [Use case 2, UC2](#use-case-2-uc2)
    - [Use case x, UCx](#use-case-x-ucx)
- [Glossary](#glossary)
- [System Design](#system-design)
- [Deployment Diagram](#deployment-diagram)

# Informal description

EZElectronics (read EaSy Electronics) is a software application designed to help managers of electronics stores to manage their products and offer them to customers through a dedicated website. Managers can assess the available products, record new ones, and confirm purchases. Customers can see available products, add them to a cart and see the history of their past purchases.

# Stakeholders

| Stakeholder name | Description |
|:----------------:|:-----------:|
|     Customer     |             |
|     Manager      |             |
|   Store owner    |             |
|    Developer     |             |


# Context Diagram and interfaces

## Context Diagram

![ContextDiagram.png](RequirementsV1%2FContextDiagram.png)

## Interfaces

\<describe here each interface in the context diagram>

\<GUIs will be described graphically in a separate document>

|  Actor   | Logical Interface | Physical Interface |
|:--------:|:-----------------:|:------------------:|
| Customer |      Website      |         PC         |
| Manager  |      Website      |         PC         |

# Stories and personas

\<A Persona is a realistic impersonation of an actor. Define here a few personas and describe in plain text how a persona interacts with the system>

\<Persona is-an-instance-of actor>

\<stories will be formalized later as scenarios in use cases>

# Functional and non functional requirements

## Functional Requirements

|  ID   |                                Description                                |
|:-----:|:-------------------------------------------------------------------------:|
|  FR1  |                              Manage products                              |
| FR1.1 |                          Add or delete a product                          |
| FR1.2 |                Retrieve specific product and all products                 |
| FR1.3 | Retrieve products of a specific category and products of a specific model |
| FR1.4 |              Increase or decrease products in the inventory               |
| FR1.5 |                            Delete all products                            |
|  FR2  |                           Manage user's account                           |
| FR2.1 |                   Create or delete a user for each role                   |
| FR2.2 |              Retrieve specific user information and session               |
| FR2.3 |              Retrieve all users and users of a specific role              |
| FR2.4 |                         Perform login and logout                          |
| FR2.5 |                             Delete all users                              |
|  FR3  |                            Manage user's cart                             |
| FR3.1 |                  Add/remove product to/from user's cart                   |
| FR3.2 |                 Retrieve history for all purchased carts                  |
| FR3.3 |                  Compute cart cost and perform checkout                   |
| FR3.4 |                       Retrieve current cart details                       |
| FR3.5 |                             Delete all carts                              |


## Non Functional Requirements

| ID  | Type (efficiency, reliability, ..) |                                                           Description                                                           |  Refers to  |
|:---:|:----------------------------------:|:-------------------------------------------------------------------------------------------------------------------------------:|:-----------:|
| NFR |             Efficiency             |                                   No requests should take than more than 1 second to complete                                   | FR 1, 2, 3  |
| NFR |             Efficiency             |                             The percentage of errors should not exceed 0.5% over a span of one week                             | FR 1, 2, 3  |
| NFR |            Portability             |            The web-based interface should be compatible with popular web browsers, ensuring consistent functionality            | FR 1, 2, 3  |
| NFR |            Reliability             |                                                  Website uptime should be 99%                                                   | FR 1, 2, 3  |
| NFR |            Scalability             |   The system should be designed to scale horizontally by adding more servers to handle increased load as the user base grows    | FR 1, 2, 3  |
| NFR |              Security              |                                   User's credentials should be stored with proper encryption                                    | FR 2.1, 2.2 |
| NFR |             Usability              | The user interface should be user-friendly, requiring minimal training for customers and managers to navigate and perform tasks |   FR 1, 3   |
| NFR |             Usability              |                                 The application should be accessible to users with disabilities                                 |    FR 3     |
| NFR |          Maintainability           |                                               The code should be well-documented                                                | FR 1, 2, 3  |
| NFR |          Maintainability           |                                              The APIs should use proper versioning                                              | FR 1, 2, 3  |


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

![DeploymentDiagram.png](RequirementsV1%2FDeploymentDiagram.png)
