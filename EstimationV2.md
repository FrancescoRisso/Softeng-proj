# Project Estimation - FUTURE
Date: 03/05/2024

Version:


# Estimation approach
Consider the EZElectronics  project in FUTURE version (as proposed by your team in requirements V2), assume that you are going to develop the project INDEPENDENT of the deadlines of the course, and from scratch (not from V1)

# Estimate by size
### 
|             | Estimate                        |             
| ----------- | ------------------------------- |  
| NC =  Estimated number of classes to be developed   | 25 |             
|  A = Estimated average size per class, in LOC       | 100 | 
| S = Estimated size of project, in LOC (= NC * A) | 2500 (=25x100) |
| E = Estimated effort, in person hours (here use productivity 10 LOC per person hour)  | 250 (=2500/10) |   
| C = Estimated cost, in euro (here use 1 person hour cost = 30 euro) | 7500 (=250x30) | 
| Estimated calendar time, in calendar weeks (Assume team of 4 people, 8 hours per day, 5 days per week ) | 1.56 (=250/(4x8x5)) |       

###
We took an average of 1-2 classes per use case. As we have have 15 use cases, we went with an estimation of 25 classes.

We went with an estimation of 100 lines of code per class.

# Estimate by product decomposition
### 
|         Component name    | Estimated effort (person hours)   |             
| ----------- | ------------------------------- | 
| Requirement document    | 20 |
| GUI prototype | 20 |
| Design document | 20 |
| Code | 100 |
| Unit tests | 40 |
| API tests | 40 |
| Management documents  | 20 |

# Estimate by activity decomposition
### 
|         Activity name    | Estimated effort (person hours)   |             
| ----------- | ------------------------------- | 
| *Requirements* | |
| Writing requirements | 20 |
| Designing GUI prototype | 10 |
| *System Setup & Configuration* | |
| Initial project setup | 5 |
| Configuration of DBs & server environments | 10 |
| Deployment setup | 5 |
| *User Management* |  |
| Implement customer account creation | 5 |
| Handle username conflicts | 5 |
| Password validation | 5 |
| Authentication process | 5 |
| Error handling for login issues | 5 |
| Session terminating | 3 |
| Insertion and update of user details | 10 |
| Unit tests | 10 |
| *Product Management* |  |
| Add, delete and mark products | 15 |
| Product updates and maintenance | 5 |
| Implementation of category-based filtering | 7 |
| Unit tests | 10 |
| *Order Processing* |  |
| Cart management | 10 |
| Order confirmation and processing | 10 |
| Payment gateway integration | 10 |
| Tracking interface | 7 |
| Order delivery handling | 5 |
| Unit tests | 10 |
| *Customer Support & Interaction* |  |
| FAQ section | 5 |
| AI chatbot integration | 10 |
| Ticket support system | 5 |
| Live chat implementation | 10 |
| *Administrative Functions* |  |
| Stock checking and ordering | 10 |
| Sale analytics | 15 |
| Unit tests | 10 |
| *Non-Functional Requirements Implementation* |  |
| Security measures | 10 |
| Performance optimization | 10 |
| Scalability planning | 7 |

###
Insert here Gantt chart with above activities

# Summary

Report here the results of the three estimation approaches. The estimates may differ.

|             | Estimated effort (person hours)                       |   Estimated duration |          
| ----------- | ------------------------------- | ---------------|
| Estimate by size | 250 | 1.56 week (or 7.81 days) |
| Estimate by product decomposition | 260 | 1.63 week (or 8.13 days) |
| Estimate by activity decomposition | 279 | 1.74 week (or 8.72 days) |

###
Discuss here the possible reasons for the difference:

Some approaches are more precise than the others, and detailing the time needed for each activity may lead to a total estimation more precise than global approaches.