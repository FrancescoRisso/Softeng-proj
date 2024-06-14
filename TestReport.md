# Test Report

<The goal of this document is to explain how the application was tested, detailing how the test cases were defined and what they cover>

# Contents

-   [Test Report](#test-report)
-   [Contents](#contents)
-   [Dependency graph](#dependency-graph)
-   [Integration approach](#integration-approach)
-   [Tests](#tests)
-   [Coverage](#coverage)
    -   [Coverage of FR](#coverage-of-fr)
    -   [Coverage white box](#coverage-white-box)

# Dependency graph

![Dependency graph](./TestReport/Dep.%20Diagram.svg)

# Integration approach

For the product component the approach used was a bottom up, by integrating first DAO and database, then adding the controller, and finally testing the whole API.

For the other components, due to time constraints, the integration tests were just done on the whole API.

# Tests

<in the table below list the test cases defined For each test report the object tested, the test level (API, integration, unit) and the technique used to define the test case (BB/ eq partitioning, BB/ boundary, WB/ statement coverage, etc)> <split the table if needed>

| Test case name | Object(s) tested | Test level | Technique used |
| :------------: | :--------------: | :--------: | :------------: |
|                |                  |            |                |

# Coverage

## Coverage of FR

<Report in the following table the coverage of functional requirements and scenarios(from official requirements) >

| Functional Requirement or scenario | Test(s) |
| :--------------------------------: | :-----: |
|                FRx                 |         |
|                FRy                 |         |
|                ...                 |         |

## Coverage white box

Report here the screenshot of coverage values obtained with jest-- coverage
