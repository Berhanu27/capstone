# SOFTWARE REQUIREMENTS SPECIFICATION (SRS)

## AgriLink Ethiopia Agricultural Marketplace

**Version:** 1.0  
**Date:** [DD/MM/YYYY]  
**Prepared by:** [Author / Team Name]  
**Organization:** [Institution / Company]

---

## Document Approval

| Name | Role | Signature | Date |
|---|---|---|---|
| [Name] | Project Supervisor | | |
| [Name] | Project Manager | | |
| [Name] | Developer | | |

## Table of Contents

1. [Introduction](#1-introduction)  
2. [Overall Description](#2-overall-description)  
3. [Specific Requirements](#3-specific-requirements)  
4. [External Interface Requirements](#4-external-interface-requirements)  
5. [Non-Functional Requirements](#5-non-functional-requirements)  
6. [System Models and Diagrams](#6-system-models-and-diagrams)  
7. [Database Requirements](#7-database-requirements)  
8. [System Constraints and Assumptions](#8-system-constraints-and-assumptions)  
9. [Appendices](#9-appendices)

---

## 1. Introduction

### 1.1 Purpose

This Software Requirements Specification (SRS) defines the functional, interface, data, security, performance, and operational requirements for **AgriLink Ethiopia Agricultural Marketplace**. It establishes the agreed scope for developers, testers, project managers, supervisors, and academic reviewers.

The document is implementation-oriented and records capabilities identified from the existing web, mobile, backend, and database artifacts. Features that are not implemented or cannot be verified are identified as assumptions or pending decisions.

### 1.2 Scope

AgriLink is a role-based agricultural marketplace that connects farmers and cooperatives with buyers, transporters, and platform administrators. The system provides:

- Account registration and JWT-based authentication.
- Role-specific dashboards for farmers, buyers, cooperatives, transporters, and administrators.
- Produce listing creation, search, filtering, updating, and status management.
- Crop and market-price records.
- Purchase orders, order negotiation, order status updates, and order chat.
- Delivery request creation, transport assignment, status updates, and delivery chat.
- Public transporter discovery and transporter availability management.
- Cooperative member management and bulk participation.
- User verification, broadcast announcements, notifications, analytics, and administrative management.
- Web and mobile clients backed by REST APIs.
- English, Amharic, and Oromo language support in the mobile application.

The system does **not** currently confirm an integrated payment gateway or automated shipment tracking. The purchase-order implementation supports a payment screenshot URL, but the end-to-end financial settlement process is not specified.

### 1.3 Definitions, Acronyms, and Abbreviations

| Term | Definition |
|---|---|
| SRS | Software Requirements Specification |
| API | Application Programming Interface |
| REST | Representational State Transfer |
| JWT | JSON Web Token |
| RBAC | Role-Based Access Control |
| UI | User Interface |
| DBMS | Database Management System |
| JPA | Java Persistence API |
| Flyway | Database schema migration and versioning tool |
| CORS | Cross-Origin Resource Sharing |
| ETB | Ethiopian Birr |
| Seller/Farmer | A registered role that publishes and manages produce listings |
| Buyer | A registered role that searches listings and places purchase orders |
| Cooperative | A registered role managing pooled produce and cooperative members |
| Transporter | A registered role that accepts and manages delivery requests |
| Administrator | An authorized role that manages users, verification, broadcasts, and analytics |

### 1.4 References

| Reference | Description |
|---|---|
| IEEE/ISO/IEC 29148:2018 | Systems and software engineering—Requirements engineering |
| Spring Boot 3.2.5 Documentation | Backend framework behavior and configuration |
| Spring Security Documentation | Authentication, authorization, and filter chain behavior |
| PostgreSQL Documentation | Relational database constraints and transactions |
| Flyway Documentation | Migration conventions and schema versioning |
| Next.js 16 Documentation | Web framework behavior |
| React Native and Expo Documentation | Mobile application behavior |
| Project source code and database migration scripts | Primary implementation evidence |

### 1.5 Document Overview

Section 2 describes the system context, users, functions, and environment. Section 3 specifies testable functional requirements, workflows, and use cases. Sections 4 and 5 specify interfaces and measurable quality attributes. Sections 6–7 describe diagrams and database structure. Sections 8–9 contain constraints, assumptions, traceability, and references.

---

## 2. Overall Description

### 2.1 Product Perspective

AgriLink is an integrated client-server system with:

- A Next.js web application.
- A React Native/Expo mobile application.
- A Spring Boot REST API.
- A PostgreSQL database managed through JPA and Flyway migrations.
- Cloudinary integration for image handling in the clients.
- SMTP email integration for notifications and administrative communication.

The web and mobile clients consume the same backend API. The system is not a standalone desktop application.

```mermaid
flowchart LR
    W[Web Client<br/>Next.js] --> API[REST API<br/>Spring Boot]
    M[Mobile Client<br/>React Native/Expo] --> API
    API --> DB[(PostgreSQL)]
    API --> SMTP[Gmail SMTP]
    W --> IMG[Cloudinary]
    M --> IMG
```

### 2.2 Product Functions

| Function Area | Summary |
|---|---|
| Authentication | Register, login, establish session, and receive JWT authorization |
| Profile | View and update personal, region, role, transporter, or cooperative information |
| Listing | Create, search, view, update, and remove produce listings |
| Market data | Display crops and price records; permit authorized updates |
| Order | Place purchase requests and manage pending, accepted, rejected, or completed states |
| Messaging | Send, read, edit, and delete messages within orders and delivery requests |
| Delivery | Create requests, assign transporters, update status, and communicate |
| Cooperative | Add, list, and remove cooperative members |
| Administration | Verify users, manage accounts, publish broadcasts, and view analytics |
| Notifications | Generate and present user-specific events |
| Localization | Provide English, Amharic, and Oromo interface options |

### 2.3 User Classes and Characteristics

| User | Characteristics | Responsibilities |
|---|---|---|
| Guest | No account or not authenticated | Browse public listings, crops, public prices, and public transporter information |
| Farmer | Authenticated role | Publish listings, receive orders, negotiate, and complete sales |
| Buyer | Authenticated role | Search produce, place orders, arrange delivery, and communicate |
| Cooperative | Authenticated role | Manage members, offer pooled produce, and manage bulk orders |
| Transporter | Authenticated role | Maintain availability and vehicle information; process delivery requests |
| Administrator | Privileged authenticated role | Verify accounts, manage users, publish broadcasts, and monitor analytics |

### 2.4 Operating Environment

- Backend: Java 21, Spring Boot 3.2.5, Maven.
- Web frontend: Next.js 16.2.1, React 19.2.4, TypeScript, Tailwind CSS.
- Mobile application: React Native 0.81.5, Expo SDK 54, React Native Web.
- Database: PostgreSQL.
- Schema migration: Flyway.
- Authentication: JWT with Spring Security.
- Email: SMTP, currently configured for Gmail SMTP.
- Image storage: Cloudinary.
- API base path: `/api`.
- Backend default port: `8080`.
- Web access: modern Chromium-, Firefox-, Safari-, or Edge-based browsers.
- Mobile: Android, iOS, and Expo web environments.
- Development hosting: localhost or a local-network IP address; production hosting is to be confirmed.

### 2.5 Design and Implementation Constraints

- The backend exposes REST/JSON services and uses a stateless JWT session model.
- The database schema must remain compatible with Flyway migration scripts.
- User passwords shall be stored as password hashes, not plaintext.
- API authorization may be enforced by Spring Security and role-specific controller/service logic.
- The implementation must support ETB as the monetary unit.
- Client and server field names must remain synchronized.
- The system depends on network availability and external SMTP/image services.
- Production HTTPS, domains, certificates, secrets management, and hosting topology are not specified in the repository.

### 2.6 User Documentation

The project shall provide:

- A README or setup guide.
- Backend startup instructions.
- Web and mobile startup instructions.
- API documentation sufficient for integration testing.
- Role-specific user guidance for registration, listing, ordering, delivery, and administration.
- Troubleshooting documentation for backend and mobile network configuration.

### 2.7 Assumptions and Dependencies

- ASS-01: PostgreSQL is available before backend startup.
- ASS-02: Java 21 and Node.js/npm-compatible runtimes are installed by operators.
- ASS-03: Mobile devices can reach the backend address over the network.
- ASS-04: SMTP credentials are valid and email delivery is optional unless explicitly required.
- ASS-05: Cloudinary credentials are configured when image upload is enabled.
- ASS-06: A user’s role is selected during registration or assigned by the system/administrator.
- DEP-01: The API remains the shared boundary between web, mobile, and backend components.
- DEP-02: The verified status is the authoritative indicator for privileged marketplace participation, subject to final business approval.
- DEP-03: Real-time push or WebSocket communication is not assumed unless implemented and tested.

---

## 3. Specific Requirements

### 3.1 Functional Requirement Rules

A requirement shall be considered satisfied only when the specified behavior is observable, testable, and restricted to the stated actor and role.

#### 3.1.1 Authentication and Accounts

| ID | Requirement | Priority |
|---|---|---|
| FR-001 | The system shall allow a guest to register by providing full name, phone number, role, password, region, and required role-specific fields. | High |
| FR-002 | The system shall reject registration when the phone number is duplicate or a required validation rule fails. | High |
| FR-003 | The system shall authenticate a registered user using valid credentials and return a JWT for authorized API access. | High |
| FR-004 | The system shall reject invalid login credentials with an authentication error. | High |
| FR-005 | The system shall terminate a session logically when the JWT expires or is invalidated by logout/credential removal on the client. | High |
| FR-006 | The system shall support roles for farmer, buyer, transporter, cooperative, and administrator. | High |
| FR-007 | The system shall prevent unauthenticated users from accessing protected API resources. | High |
| FR-008 | The system shall allow an authenticated user to view the current profile. | High |
| FR-009 | The system shall allow an authenticated user to update permitted profile fields. | Medium |
| FR-010 | The system shall allow a transporter to update vehicle availability. | Medium |
| FR-011 | The system shall allow an administrator or privileged service to create or manage user records. | High |
| FR-012 | The system shall allow an administrator to update a user's verification status. | High |

#### 3.1.2 Listings and Market Information

| ID | Requirement | Priority |
|---|---|---|
| FR-013 | The system shall allow an authorized seller to create a produce listing with crop, quantity, unit, price, location, description, and optional image. | High |
| FR-014 | The system shall allow guests to retrieve active public listings. | High |
| FR-015 | The system shall allow an authenticated or guest user to search listings by crop, location, seller, quantity, and/or status. | High |
| FR-016 | The system shall allow a seller to update listing fields or status they own. | High |
| FR-017 | The system shall allow a seller to delete or mark a listing as unavailable according to authorization rules. | High |
| FR-018 | The system shall allow listing views and inquiries to be represented in listing statistics. | Medium |
| FR-019 | The system shall provide a crop catalogue containing available crop names. | Medium |
| FR-020 | The system shall allow public users to retrieve crop and market-price records. | Medium |
| FR-021 | The system shall permit an authorized administrator or service to add crop and price records. | Medium |

#### 3.1.3 Purchase Orders

| ID | Requirement | Priority |
|---|---|---|
| FR-022 | The system shall allow a buyer to place a purchase order on a listing or seller offer. | High |
| FR-023 | An order shall contain buyer, seller, listing reference, crop name, requested quantity, unit, offered price, and optional message. | High |
| FR-024 | The system shall assign each new order status `pending`. | High |
| FR-025 | The system shall allow the seller or cooperative to retrieve their incoming orders. | High |
| FR-026 | The system shall allow the buyer to retrieve their outgoing orders. | High |
| FR-027 | The system shall allow a seller to accept or reject an order with optional response, available quantity, and final price. | High |
| FR-028 | The system shall allow a seller to mark an accepted order as completed. | Medium |
| FR-029 | The system shall allow only participants of an order to view or update it as permitted. | High |
| FR-030 | The system shall store an optional payment-screenshot URL for an order. | Medium |
| FR-031 | The system shall provide order status values pending, accepted, rejected, and completed or the implementation's equivalent finalized status set. | High |
| FR-032 | The system shall allow order participants to send, retrieve, mark as read, edit, and delete order messages within authorization rules. | High |

#### 3.1.4 Delivery

| ID | Requirement | Priority |
|---|---|---|
| FR-033 | The system shall allow a buyer to create a delivery request with pickup location, destination, cargo type, weight, preferred time, optional price offer, and notes. | High |
| FR-034 | The system shall allow a buyer to select an available transporter. | High |
| FR-035 | The system shall allow the buyer to retrieve buyer-created delivery requests. | High |
| FR-036 | The system shall allow the transporter to retrieve requests assigned to them. | High |
| FR-037 | The system shall allow a transporter to accept or reject a delivery request and record a rejection reason. | High |
| FR-038 | The system shall allow a transport participant to update status between pending, accepted, in-transit, delivered, and rejected. | High |
| FR-039 | The system shall allow only buyer or assigned transporter participants to communicate in a delivery request chat. | High |
| FR-040 | The system shall allow delivery chat messages to be read, edited, deleted, and marked read within authorization rules. | Medium |

#### 3.1.5 Cooperatives and Administration

| ID | Requirement | Priority |
|---|---|---|
| FR-041 | The system shall allow a cooperative to add a member with name, phone, crop, quantity, unit, and price per unit. | High |
| FR-042 | The system shall allow a cooperative to retrieve and remove its own members. | High |
| FR-043 | The system shall allow an administrator to retrieve pending verification records and platform analytics. | High |
| FR-044 | The system shall allow an administrator to create, update, or delete broadcast messages. | High |
| FR-045 | The system shall allow public or authenticated users to retrieve broadcasts permitted for their role or status. | Medium |
| FR-046 | The system shall provide role-specific web and mobile navigation and dashboards. | High |
| FR-047 | The system shall create or expose notifications for relevant user events, including orders, verification, delivery, and system updates. | Medium |
| FR-048 | The system shall support interface language selection among English, Amharic, and Oromo. | Medium |

### 3.2 Business Rules

| ID | Rule |
|---|---|
| BR-01 | A phone number shall be unique among registered users. |
| BR-02 | Passwords shall never be returned by the API or stored as plaintext. |
| BR-03 | Monetary values shall be non-negative and stored with two decimal places. |
| BR-04 | Quantity and member quantity shall be positive when represented as numeric values. |
| BR-05 | A listing update or delete operation shall be limited to its authorized owner or administrator. |
| BR-06 | A purchase order shall transition from pending to accepted, rejected, or completed only according to seller authorization. |
| BR-07 | A delivery request shall be associated with a buyer and an assigned transporter. |
| BR-08 | Only a message sender or an explicitly authorized administrator shall edit or delete a message. |
| BR-09 | A user shall have only the permissions associated with authenticated role(s). |
| BR-10 | The verification status shall default to unverified. |

### 3.3 Use Case Summary

| Use Case ID | Use Case | Actors | Associated Requirements |
|---|---|---|---|
| UC-01 | Register Account | Guest | FR-001–FR-002 |
| UC-02 | Authenticate | Registered user | FR-003–FR-007 |
| UC-03 | Manage Profile | Registered user | FR-008–FR-012 |
| UC-04 | Manage Listing | Farmer/Cooperative | FR-013–FR-018 |
| UC-05 | Search Market | Guest/Buyer | FR-014–FR-020 |
| UC-06 | Place Purchase Order | Buyer | FR-022–FR-032 |
| UC-07 | Respond to Purchase Order | Farmer/Cooperative | FR-025–FR-032 |
| UC-08 | Request Delivery | Buyer | FR-033–FR-040 |
| UC-09 | Manage Delivery | Transporter | FR-035–FR-040 |
| UC-10 | Manage Cooperative Members | Cooperative | FR-041–FR-042 |
| UC-11 | Administer Platform | Administrator | FR-011–FR-012, FR-043–FR-047 |

### 3.4 Detailed Use Cases

#### UC-01 Register Account

- **Actors:** Guest
- **Preconditions:** The guest has access to the web or mobile registration screen.
- **Main Flow:**
  1. The guest selects a role and enters required personal and role-specific information.
  2. The system validates required fields and uniqueness.
  3. The system creates the user and hashes the password.
  4. The system assigns the initial verification state.
  5. The system confirms successful registration and presents login or dashboard access.
- **Alternative Flow:** Email or role-specific fields are omitted where not required.
- **Exception Flow:** Invalid, duplicate, or incomplete information produces a field or API error and no account is created.
- **Postcondition:** The registered account is persisted.

#### UC-06 Place Purchase Order

- **Actors:** Buyer, Farmer or Cooperative
- **Preconditions:** The buyer is authenticated; the selected listing is available.
- **Main Flow:**
  1. Buyer selects a listing and requests an order.
  2. Buyer enters quantity, unit, offered price, and optional message.
  3. The system validates actor authorization and order fields.
  4. The system creates a pending order.
  5. The seller is notified or made aware through the order dashboard.
- **Alternative Flow:** The buyer enters a payment screenshot URL when supported.
- **Exception Flow:** Invalid listing, authorization failure, or validation failure produces an error and no order is created.
- **Postcondition:** A pending order and an associated audit notification/event are persisted where supported.

#### UC-07 Respond to Purchase Order

- **Actors:** Farmer or Cooperative
- **Preconditions:** The seller is authenticated and the order is assigned to them.
- **Main Flow:**
  1. The seller opens an incoming order.
  2. The seller enters accept/reject or completed action and optional response details.
  3. The system validates ownership and status transition.
  4. The system updates the order and timestamp.
  5. The buyer can view the updated status and continue order chat.
- **Exception Flow:** Unauthorized access or invalid state transition is rejected.
- **Postcondition:** The order status and response details are persisted.

#### UC-08 Request Delivery

- **Actors:** Buyer, Transporter
- **Preconditions:** Buyer is authenticated and an available transporter is selected.
- **Main Flow:**
  1. Buyer enters pickup, destination, cargo, weight, timing, and offer.
  2. The system validates fields and creates a pending request.
  3. The assigned transporter views the request.
  4. The transporter accepts or rejects it.
  5. Accepted requests progress to in-transit and delivered states.
- **Exception Flow:** Missing location, invalid weight/offer, or invalid transporter produces an error.
- **Postcondition:** The delivery request and state history are persisted.

#### UC-11 Administer Platform

- **Actors:** Administrator
- **Preconditions:** Administrator is authenticated and authorized.
- **Main Flow:**
  1. Administrator signs in.
  2. Administrator views users, verification queues, analytics, and broadcasts.
  3. Administrator verifies or rejects/verifies accounts and updates platform content.
  4. The system persists changes and exposes them to relevant users.
- **Exception Flow:** An unauthorized or invalid operation is rejected.
- **Postcondition:** Administrative actions are reflected in platform records.

### 3.5 System Workflows

#### 3.5.1 Purchase Workflow

```mermaid
flowchart TD
    A[Buyer searches listing] --> B[Buyer submits order]
    B --> C{Valid request?}
    C -->|No| D[Display validation error]
    C -->|Yes| E[Order status: pending]
    E --> F[Seller reviews order]
    F --> G{Seller decision}
    G -->|Reject| H[Status: rejected]
    G -->|Accept| I[Status: accepted]
    I --> J[Buyer and seller chat]
    J --> K[Seller marks completed]
    K --> L[Status: completed]
```

#### 3.5.2 Delivery Workflow

```mermaid
flowchart TD
    A[Buyer creates request] --> B[Assign transporter]
    B --> C[Status: pending]
    C --> D{Transporter decision}
    D -->|Reject| E[Status: rejected]
    D -->|Accept| F[Status: accepted]
    F --> G[Status: in-transit]
    G --> H[Status: delivered]
```

---

## 4. External Interface Requirements

### 4.1 User Interface

- The web application shall provide responsive pages and role-oriented dashboards.
- Navigation shall expose public marketplace content and protected role features according to authentication and authorization.
- Forms shall provide labels, inline or summary validation, and retry guidance.
- Destructive operations shall require clear confirmation where practical.
- Images shall have alternate text or an equivalent accessible fallback.
- Mobile screens shall support readable touch targets and portrait/landscape behavior appropriate to the device.
- Interface text shall support English, Amharic, and Oromo in the mobile application.
- Unauthorized screens or actions shall redirect or display a clear access-denied message.

### 4.2 Hardware Interface

The system has no dedicated hardware interface. Supported hardware includes:

- Standard keyboard, mouse, and touchscreen input.
- Device cameras or image galleries for optional image selection.
- Network hardware or mobile data used for HTTPS/HTTP API communication.

A production deployment shall enforce HTTPS-compatible network equipment and certificates.

### 4.3 Software Interface

| Interface | Technology/Protocol | Purpose |
|---|---|---|
| Web client | Next.js, React, TypeScript | Marketplace and administration UI |
| Mobile client | React Native, Expo | Mobile marketplace UI |
| REST API | JSON over HTTP/HTTPS | Shared client/server operations |
| Backend | Java, Spring Boot | Business logic and authorization |
| Database | PostgreSQL/JDBC/JPA | Persistent storage |
| Schema migration | Flyway | Versioned database changes |
| Email | SMTP | Email notification delivery |
| Image service | Cloudinary | Image upload and retrieval |

### 4.4 Communication Interface

- REST API requests shall use HTTP/HTTPS with JSON request and response bodies.
- Clients shall send the JWT in the configured authorization header after login.
- CORS responses shall permit intended web and local mobile development origins.
- API errors shall return structured JSON with an HTTP status and human-readable message.
- The backend shall listen on port `8080` in the development configuration.
- Production communication shall use TLS/HTTPS.

### 4.5 API Integration Requirements

The implementation exposes or uses endpoint families including:

| Area | Example Endpoint Pattern | Access |
|---|---|---|
| Authentication | `/api/auth/register`, `/api/auth/login` | Public/authenticated |
| Crops | `/api/crops/**` | Public read |
| Prices | `/api/prices/**` | Public read |
| Listings | `/api/listings/**` | Public read; protected write |
| Users | `/api/users/**` | Protected or public transporter/profile endpoints |
| Orders | `/api/orders/**` | Buyer/seller participants |
| Delivery | `/api/delivery-requests/**` | Buyer/transporter participants |
| Broadcasts | `/api/broadcasts/**` | Public read; protected write |
| Cooperative | `/api/cooperative/members/**` | Cooperative |
| Analytics | `/api/analytics/platform` | Administrator |

### 4.6 API Format Requirements

- Success responses shall use appropriate HTTP 2xx status codes.
- `400` shall indicate validation or malformed input.
- `401` shall indicate missing or invalid authentication.
- `403` shall indicate insufficient authorization.
- `404` shall indicate a missing resource.
- `409` shall indicate conflicts such as duplicate resources.
- `500` shall indicate an unexpected server failure without exposing credentials or sensitive internals.

---

## 5. Non-Functional Requirements

| ID | Category | Measurable Requirement |
|---|---|---|
| NFR-001 | Performance | The system shall respond to at least 95% of normal listing, search, profile, and order requests within 2 seconds under the defined test load. |
| NFR-002 | Performance | Database-backed listing or order search shall return the first page within 3 seconds for 10,000 records in an acceptance test. |
| NFR-003 | Security | Passwords shall be stored using BCrypt or an equivalent strong adaptive password-hash algorithm. |
| NFR-004 | Security | Protected API endpoints shall reject missing, expired, malformed, or invalid JWT credentials with HTTP 401 or 403. |
| NFR-005 | Security | Every write endpoint shall enforce role or ownership authorization in addition to authentication. |
| NFR-006 | Security | The system shall reject SQL injection, script injection, and unsafe path input through parameterization and validation. |
| NFR-007 | Security | Production communication shall use TLS 1.2 or later. |
| NFR-008 | Reliability | The system shall maintain persisted records consistently when valid transactions succeed. |
| NFR-009 | Reliability | A failed external email or image operation shall not corrupt core marketplace records. |
| NFR-010 | Availability | The target production availability shall be 99.5% monthly, excluding approved maintenance. |
| NFR-011 | Usability | A first-time authenticated user shall complete registration or listing creation through no more than 3 principal screens, excluding validation corrections. |
| NFR-012 | Usability | Validation errors shall identify the affected field or operation. |
| NFR-013 | Usability | The web UI shall remain usable at widths from 360 px to 1920 px. |
| NFR-014 | Accessibility | Core controls shall have text labels or accessible names; keyboard users shall be able to activate core navigation and forms. |
| NFR-015 | Scalability | The stateless API shall support horizontal process scaling when backed by shared PostgreSQL and external image storage. |
| NFR-016 | Maintainability | Backend, web, and mobile source shall use module separation and documented API contracts. |
| NFR-017 | Maintainability | Database schema changes shall be managed as ordered Flyway migration scripts. |
| NFR-018 | Compatibility | The web UI shall support current stable Chrome, Edge, Firefox, and Safari releases. |
| NFR-019 | Compatibility | The mobile app shall support the configured Expo/React Native target versions. |
| NFR-020 | Privacy | National ID, password, email, phone, and payment-related data shall not be returned unnecessarily in public responses. |
| NFR-021 | Privacy | Public user listing responses shall expose only fields permitted for marketplace discovery. |
| NFR-022 | Auditability | Administrative and security-sensitive actions shall be loggable with actor, action, timestamp, and target identity. |
| NFR-023 | Localization | Critical navigation labels and system errors shall have English, Amharic, and Oromo translations in the mobile app where specified. |

---

## 6. System Models and Diagrams

### 6.1 Use Case Diagram

```mermaid
flowchart LR
    Guest((Guest)) --> UCSearch[Search Listings & Prices]
    Guest --> UCRegister[Register]

    Buyer((Buyer)) --> UCLogin[Login]
    Buyer --> UCSearch
    Buyer --> UCOrder[Place Purchase Order]
    Buyer --> UCDelivery[Request Delivery]

    Seller((Farmer / Cooperative)) --> UCLogin
    Seller --> UCListing[Manage Listings]
    Seller --> UCRespond[Respond to Orders]
    Seller --> UCMembers[Manage Cooperative Members]

    Transporter((Transporter)) --> UCLogin
    Transporter --> UCTransport[Manage Delivery Requests]

    Admin((Administrator)) --> UCLogin
    Admin --> UCVerify[Verify Users]
    Admin --> UCBroadcast[Manage Broadcasts]
    Admin --> UCAnalytics[View Analytics]
```

### 6.2 Class Diagram

```mermaid
classDiagram
    class User {
      +Long id
      +String fullName
      +String phone
      +String passwordHash
      +String region
      +String verificationStatus
    }
    class Role {
      +Long id
      +String name
    }
    class ProduceListing {
      +Long id
      +String cropName
      +String quantity
      +String unit
      +Decimal askingPrice
      +String location
      +String status
    }
    class PurchaseOrder {
      +Long id
      +String cropName
      +String status
      +Decimal offeredPrice
    }
    class DeliveryRequest {
      +Long id
      +String pickupLocation
      +String destination
      +String status
    }
    class CooperativeMember {
      +Long id
      +String fullName
      +String cropName
      +Decimal quantity
    }
    class BroadcastMessage {
      +Long id
      +String title
      +String content
    }

    User "1" -- "*" Role
    User "1" -- "*" ProduceListing
    User "1" -- "*" PurchaseOrder
    ProduceListing "1" -- "*" PurchaseOrder
    BuyerUser "1" -- "*" DeliveryRequest
    TransporterUser "1" -- "*" DeliveryRequest
    User "1" -- "*" CooperativeMember
```

### 6.3 Sequence Diagram: Place and Accept Order

```mermaid
sequenceDiagram
    actor Buyer
    participant Web as Web/Mobile Client
    participant API as Spring Boot API
    participant DB as PostgreSQL

    Buyer->>Web: Select listing and submit order
    Web->>API: POST /api/orders
    API->>API: Validate JWT and input
    API->>DB: Insert purchase_orders record
    DB-->>API: Order created
    API-->>Web: HTTP 201 + order response
    Web-->>Buyer: Show pending order

    actor Seller
    Seller->>Web: Open incoming orders
    Web->>API: GET /api/orders/seller
    API->>DB: Query seller orders
    DB-->>API: Pending order list
    API-->>Web: HTTP 200
    Seller->>Web: Accept order
    Web->>API: PATCH /api/orders/{id}
    API->>DB: Update status to accepted
    DB-->>API: Updated record
    API-->>Web: HTTP 200
```

### 6.4 System Architecture

```mermaid
flowchart TB
    subgraph Clients
        A[Next.js Web]
        B[Expo/React Native]
    end
    subgraph Backend
        C[Spring Security / JWT]
        D[REST Controllers]
        E[Service and Domain Logic]
        F[Repositories / JPA]
    end
    subgraph Data and External
        G[(PostgreSQL)]
        H[Cloudinary]
        I[SMTP]
    end
    A --> C
    B --> C
    C --> D --> E --> F --> G
    E --> H
    E --> I
```

### 6.5 Activity Diagram: Listing Creation

```mermaid
flowchart TD
    A[Seller opens Add Listing] --> B[Enter crop, quantity, unit, price, location]
    B --> C[Optional add image]
    C --> D{Input valid?}
    D -->|No| E[Show validation errors]
    E --> B
    D -->|Yes| F{Authenticated?}
    F -->|No| G[Return unauthorized]
    F -->|Yes| H[Upload or reference image]
    H --> I[Create listing record]
    I --> J[Return success]
```

### 6.6 Data Flow Diagram

```mermaid
flowchart LR
    Guest[Guest] -->|Search request| P1[Search Listings]
    Buyer[Buyer] -->|Order data| P2[Create Order]
    Seller[Seller] -->|Listing data| P3[Maintain Listing]
    Transporter[Transporter] -->|Status update| P4[Manage Delivery]
    Admin[Administrator] -->|Verification/broadcast| P5[Administration]

    P1 --> DB[(AgriLink Database)]
    P2 --> DB
    P3 --> DB
    P4 --> DB
    P5 --> DB
    DB --> P1
    DB --> P2
    DB --> P3
    DB --> P4
    DB --> P5

    P2 -->|Notification| Buyer
    P2 -->|Order alert| Seller
```

### 6.7 Entity Relationship Diagram

```mermaid
erDiagram
    USERS ||--o{ USER_ROLES : assigned
    ROLES ||--o{ USER_ROLES : contains
    USERS ||--o{ PRODUCE_LISTINGS : sellers
    CROPS ||--o{ PRODUCE_LISTINGS : classified
    USERS ||--o{ DEMAND_POSTS : buyer
    CROPS ||--o{ DEMAND_POSTS : requests
    PRODUCE_LISTINGS ||--o{ PURCHASE_ORDERS : listing
    USERS ||--o{ PURCHASE_ORDERS : buyer
    USERS ||--o{ PURCHASE_ORDERS : seller
    PURCHASE_ORDERS ||--o{ ORDER_MESSAGES : contains
    USERS ||--o{ ORDER_MESSAGES : sends
    USERS ||--o{ DELIVERY_REQUESTS : buyer
    USERS ||--o{ DELIVERY_REQUESTS : transporter
    DELIVERY_REQUESTS ||--o{ DELIVERY_MESSAGES : contains
    USERS ||--o{ COOPERATIVE_MEMBERS : cooperative
    CROPS ||--o{ PRICE_RECORDS : priced
    MARKETS ||--o{ PRICE_RECORDS : location
    USERS ||--o{ NOTIFICATIONS : receives

    USERS {
        bigint user_id PK
        varchar full_name
        varchar phone UK
        varchar password_hash
        varchar region
        varchar verification_status
    }
    ROLES {
        bigint role_id PK
        varchar user_name
    }
    PRODUCE_LISTINGS {
        bigint listing_id PK
        bigint seller_id FK
        bigint crop_id FK
        numeric asking_price
        varchar quantity
        varchar status
    }
    PURCHASE_ORDERS {
        bigint id PK
        bigint buyer_id FK
        bigint seller_id FK
        bigint listing_id FK
        varchar status
    }
```

---

## 7. Database Requirements

### 7.1 Database Overview

PostgreSQL is the primary database. Flyway migrations create and evolve the relational schema. JPA entities map application objects to tables. Referential integrity shall be enforced with primary keys and foreign keys.

### 7.2 Core Table Structures

#### 7.2.1 Users

| Column | Type | Constraint |
|---|---|---|
| user_id | BIGSERIAL | Primary key |
| full_name | VARCHAR(200) | Not null |
| phone | VARCHAR(50) | Not null, unique |
| email | VARCHAR(200) | Nullable |
| password_hash | VARCHAR | Not null where authentication uses password |
| national_id | VARCHAR(50) | Nullable |
| region | VARCHAR(100) | Nullable |
| verification_status | VARCHAR(50) | Default `unverified` |
| vehicle_type | VARCHAR(100) | Nullable |
| vehicle_capacity | VARCHAR(100) | Nullable |
| vehicle_image_url | VARCHAR | Nullable |
| available | BOOLEAN | Default false |
| cooperative_name | VARCHAR(200) | Nullable |
| member_count | INTEGER | Nullable |

#### 7.2.2 Produce Listings

| Column | Type | Constraint |
|---|---|---|
| listing_id | BIGSERIAL | Primary key |
| seller_id | BIGINT | Foreign key to users |
| crop_id | BIGINT | Foreign key to crops |
| asking_price | NUMERIC(12,2) | Not null |
| quantity | VARCHAR(50) | Nullable |
| unit | VARCHAR(20) | Nullable |
| location | VARCHAR(200) | Nullable |
| description | TEXT | Nullable |
| image_url | VARCHAR | Nullable |
| status | VARCHAR | Nullable/enum-equivalent |

#### 7.2.3 Purchase Orders

| Column | Type | Constraint |
|---|---|---|
| id | BIGSERIAL | Primary key |
| buyer_id | BIGINT | Foreign key, not null |
| seller_id | BIGINT | Foreign key, not null |
| listing_id | BIGINT | Foreign key, nullable |
| crop_name | VARCHAR(255) | Not null |
| requested_quantity | VARCHAR(255) | Not null |
| unit | VARCHAR(50) | Not null |
| offered_price | DECIMAL(10,2) | Nullable |
| status | VARCHAR(50) | Not null, default pending |
| payment_screenshot_url | VARCHAR(500) | Nullable |
| buyer_message | TEXT | Nullable |
| farmer_response | TEXT | Nullable |
| seller_viewed_at | TIMESTAMP | Nullable |
| created_at | TIMESTAMP | Not null |
| updated_at | TIMESTAMP | Not null/updated by trigger |

#### 7.2.4 Order Messages

| Column | Type | Constraint |
|---|---|---|
| id | BIGSERIAL | Primary key |
| order_id | BIGINT | Foreign key, cascade delete |
| sender_id | BIGINT | Foreign key, cascade delete |
| message | TEXT | Not null |
| is_read | BOOLEAN | Not null, default false |
| created_at | TIMESTAMP | Not null |
| updated_at | TIMESTAMP | Nullable |
| is_edited | BOOLEAN | Default false |
| deleted_at | TIMESTAMP | Nullable |

#### 7.2.5 Delivery Requests

| Column | Type | Constraint |
|---|---|---|
| request_id | BIGSERIAL | Primary key |
| buyer_id | BIGINT | Foreign key |
| transporter_id | BIGINT | Foreign key |
| pickup_location | VARCHAR(200) | Nullable |
| destination | VARCHAR(200) | Nullable |
| cargo_type | VARCHAR(100) | Nullable |
| weight_value | NUMERIC(12,2) | Nullable |
| weight_unit | VARCHAR(20) | Nullable |
| preferred_time | VARCHAR(100) | Nullable |
| price_offer | NUMERIC(12,2) | Nullable |
| notes | TEXT | Nullable |
| status | VARCHAR(30) | Default pending |
| reject_reason | VARCHAR(300) | Nullable |

#### 7.2.6 Cooperative Members

| Column | Type | Constraint |
|---|---|---|
| member_id | BIGSERIAL | Primary key |
| cooperative_id | BIGINT | Foreign key to users |
| full_name | VARCHAR(200) | Not null |
| phone | VARCHAR(50) | Not null |
| crop_name | VARCHAR(200) | Not null |
| quantity | NUMERIC(12,2) | Not null |
| unit | VARCHAR(20) | Not null |
| price_per_unit | NUMERIC(12,2) | Not null |

### 7.3 Additional Entities

The schema also includes or is designed to support roles, crops, markets, price records, demand posts, matches, transactions, disputes, ratings, message threads/messages, notifications, broadcast messages, audit logs, and delivery messages.

### 7.4 Data Validation Requirements

- Numeric prices and quantities shall reject negative values.
- Rating scores shall be in the range 1–5.
- Email fields, when provided, shall match a valid email format.
- Phone numbers shall be normalized or validated consistently; uniqueness remains enforced at the database level.
- Order status values shall be restricted to a supported controlled set.
- Foreign keys shall prevent orphaned records except where explicit cascade or set-null behavior is required.
- Required text fields shall reject null or whitespace-only values.

### 7.5 Data Security

- Database credentials shall be externalized from source code in production.
- TLS shall be used for database connections where the infrastructure supports it.
- Database accounts shall use least-privilege access.
- Sensitive fields shall be excluded from public API DTO responses.
- Backups shall be encrypted and access-controlled.
- Deletion and retention policies shall comply with applicable institutional and national policy.

### 7.6 Backup and Recovery

The repository does not specify a production backup schedule. The operational requirement is:

- Recoverable database backups shall be retained according to an approved institutional policy.
- A restore shall be tested at least quarterly in non-production.
- Restore procedures shall include database migration state and last-known backup time.
- Critical configuration and external data references shall be backed up separately.

---

## 8. System Constraints and Assumptions

### 8.1 Technical Constraints

| ID | Constraint |
|---|---|
| TC-01 | PostgreSQL is required by the configured persistence implementation. |
| TC-02 | Java 21 is required for the backend build. |
| TC-03 | API clients must use the shared `/api` base route. |
| TC-04 | JWT expiration is configured at 60 minutes in the supplied development configuration. |
| TC-05 | Flyway migrations require stable, ordered migration scripts. |
| TC-06 | The mobile app requires network access to the backend. |

### 8.2 Operational Constraints

- Application secrets must be removed from configuration files and version control before public deployment.
- Deployment operations must configure production database credentials and SMTP credentials.
- The repository does not define a production hosting provider or container strategy.
- Monitoring, alerting, and centralized log retention require deployment configuration.

### 8.3 Business Constraints

- Verification rules and the exact meaning of a verified account are to be approved by the project owner.
- Payment settlement and refunds are not integrated and shall not be described as a completed system capability.
- Delivery availability and status transitions require final confirmation from operational stakeholders.
- Local language translations require review for correctness and completeness.

### 8.4 Assumption Register

| ID | Assumption | Risk if False | Resolution Authority |
|---|---|---|---|
| ASM-01 | PostgreSQL remains the production database. | Migration or persistence changes required. | Technical lead |
| ASM-02 | The application is a web and mobile marketplace. | Scope change. | Project supervisor |
| ASM-03 | JWT is the authentication mechanism. | Security redesign. | Technical lead |
| ASM-04 | Email and Cloudinary credentials are optional external dependencies. | Registration/notification/image gaps. | Project manager |
| ASM-05 | No external payment gateway is currently in scope. | Payment workflow remains manual or unsupported. | Business owner |
| ASM-06 | Production backup and availability targets follow institutional policy. | Operational acceptance failure. | Operations owner |

---

## 9. Appendices

### 9.1 Acceptance Criteria

| ID | Acceptance Criterion | Verification |
|---|---|---|
| AC-01 | A guest can register once using a unique phone number and valid required fields. | Functional test |
| AC-02 | Invalid login credentials cannot create an authenticated session. | Security test |
| AC-03 | Only authorized users can create, update, or delete protected resources. | Role/authorization test |
| AC-04 | Public users can search listings and view permitted listing details. | Functional test |
| AC-05 | A buyer can place a pending order and the assigned seller can accept or reject it. | End-to-end test |
| AC-06 | Order and delivery participants can exchange authorized messages. | Functional and security test |
| AC-07 | A buyer can create a delivery request and the assigned transporter can update status. | End-to-end test |
| AC-08 | An administrator can verify a user and publish a broadcast. | Administrative test |
| AC-09 | Passwords are not returned or stored as plaintext. | Code/database security test |
| AC-10 | The web UI is usable at 360 px and larger widths. | Responsive UI test |
| AC-11 | API operations return appropriate success and error status codes. | API test |
| AC-12 | Database migrations succeed from the initial schema through the latest migration. | Migration test |

### 9.2 Requirements Traceability Matrix

| Requirement | Use Case | Database Entity | Interface | Test |
|---|---|---|---|---|
| FR-001–FR-007 | UC-01, UC-02 | users, roles, user_roles | `/api/auth/**` | AC-01, AC-02 |
| FR-008–FR-012 | UC-03 | users | `/api/users/**` | AC-03 |
| FR-013–FR-021 | UC-04, UC-05 | produce_listings, crops, price_records | `/api/listings/**`, `/api/crops/**`, `/api/prices/**` | AC-04 |
| FR-022–FR-032 | UC-06, UC-07 | purchase_orders, order_messages | `/api/orders/**` | AC-05, AC-06 |
| FR-033–FR-040 | UC-08, UC-09 | delivery_requests, delivery_messages | `/api/delivery-requests/**` | AC-07, AC-06 |
| FR-041–FR-048 | UC-10, UC-11 | cooperative_members, broadcasts, notifications | `/api/cooperative/**`, `/api/broadcasts/**`, `/api/analytics/**` | AC-08 |
| NFR-001–NFR-023 | All | All | Web, mobile, REST, DB | AC-09–AC-12 |

### 9.3 Glossary

| Term | Meaning |
|---|---|
| Listing | A seller's offer to sell a crop quantity at a specified price |
| Order | A buyer's request to purchase produce from a seller |
| Delivery Request | A buyer's transportation request assigned to a transporter |
| Verification | Administrative confirmation of an account or identity status |
| Broadcast | A platform-wide or targeted announcement |
| Cooperative Member | A contributor managed under a cooperative account |
| Market Price | An average or range of crop prices for a crop and market |

### 9.4 Unresolved Items

The following items must be confirmed before final stakeholder approval:

1. Production organization name and preparer name.
2. Exact verification policy.
3. Final order and delivery state transitions.
4. Integrated payment gateway or manual payment settlement process.
5. Formal backup, retention, and deletion policy.
6. Production hosting domain and TLS certificate ownership.
7. Service-level availability and monitoring approach.
8. Final Amharic and Oromo terminology review.
9. Administrative audit-log data retention.
10. Whether notifications are in-application, email, push, or a combination.

### 9.5 Revision History

| Version | Date | Description | Author |
|---|---|---|---|
| 1.0 | [DD/MM/YYYY] | Initial SRS based on project requirements and implementation review | [Author / Team Name] |

---

**End of Document**
