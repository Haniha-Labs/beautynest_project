"use strict";

const { p, h1, h2, h3, h4, body, bullet, table, figureImage } = require("./report_builder_base");

function getChapter4ExpansionXml() {
  let xml = "";

  // 1. Insert Figure 4.2 (Context Diagram)
  xml += figureImage("rId10", 5486400, 3429000, "Figure 4.2: Context Diagram (Level 0 DFD) of BeautyNest");

  xml += body("The Context Diagram depicted in Figure 4.2 defines the high-level boundary of BeautyNest, representing the application as a central software process (0.0 BeautyNest Platform) that interfaces seamlessly with three primary external entities: the Customer, the Beauty Service Provider, and the System Administrator.");

  xml += body("The Customer entity initiates interactions by transmitting account credentials, personal profile details, specific service bookings, reference styling photographs for custom design requests, GlamPass group selections, accessory shopping cart orders, and post-service reviews. In response, BeautyNest provides real-time access to the interactive service catalog, verified booking confirmation codes, negotiated quotations, digital receipts, order tracking statuses, and loyalty reward points.");

  xml += body("The Beauty Service Provider entity interacts with the platform by establishing and maintaining professional profiles, defining service specializations and pricing tiers, publishing weekly calendar availability slots, submitting formal price quotations in response to custom customer designs, and accepting or declining appointment bookings. The platform delivers real-time appointment notifications, customer location details, and performance metrics to the provider.");

  xml += body("The Administrator entity oversees overall platform integrity, approving new service provider credentials, managing service and product inventories, auditing booking transactions, handling customer feedback messages, and monitoring real-time system metrics. BeautyNest provides administrative users with centralized management reports, operational summaries, and financial transaction overviews.");

  /* ------------------------------------------------------------------ *
   * 4.2.4 Level 1 Data Flow Diagram (Overall System DFD)
   * ------------------------------------------------------------------ */
  xml += h3("4.2.4 Level 1 Data Flow Diagram (Overall System Decomposition)");

  xml += body("The Level 1 Data Flow Diagram provides a functional decomposition of the single central process of BeautyNest into eight distinct, specialized subsystems. It models the intricate information pathways connecting external entities with the underlying database storage tables.");

  xml += figureImage("rId11", 5486400, 3570000, "Figure 4.3: Level 1 Data Flow Diagram (Overall System Decomposition)");

  xml += body("As illustrated in Figure 4.3, the Level 1 DFD decomposes BeautyNest into the following core processes:");

  xml += bullet("Process 1.0 (Authenticate & Profile Management): Handles registration, password hashing via scrypt, session creation, and profile modifications, writing to and reading from Data Store D1 (users & sessions).");

  xml += bullet("Process 2.0 (Service & Design Gallery Browsing): Enables customers to query the catalog of nail art, mehendi, and hairstyling options from Data Store D2 (services & designs).");

  xml += bullet("Process 3.0 (Custom Design & Quotation Negotiation): Captures customer-uploaded design reference images, routes requests to eligible providers, records proposed quotes in Data Store D5 (quotes & swaps), and notifies customers upon quote completion.");

  xml += bullet("Process 4.0 (Appointment Booking & Slot Scheduling): Orchestrates the verification of available provider schedules (Data Store D3), validates Bangalore area pincodes, prevents double-booking conflicts, and records confirmed bookings into Data Store D4 (bookings & packages).");

  xml += bullet("Process 5.0 (Glam Package Builder & GlamPass Booking): Empowers customers to customize bundled services, purchase event passes, calculate split payments across bridesmaids or party guests, and store package definitions in Data Store D4.");

  xml += bullet("Process 6.0 (Accessories Cart & Order Checkout): Facilitates e-commerce browsing of fashion jewelry and accessories, manages real-time inventory deductions in Data Store D6 (accessories & orders), and generates verifiable digital receipts.");

  xml += bullet("Process 7.0 (Customer Reviews & Loyalty Rewards): Records star ratings, text reviews, and gamified reward point accumulations into Data Store D7 (reviews & rewards), allowing redemption of coupon discounts.");

  xml += bullet("Process 8.0 (System Administration & Provider Verification): Allows administrators to review pending provider accounts, update service pricing, adjust inventory stocks, and monitor platform analytics.");

  /* ------------------------------------------------------------------ *
   * 4.2.5 Level 2 DFD - Appointment Booking Subsystem
   * ------------------------------------------------------------------ */
  xml += h3("4.2.5 Level 2 Data Flow Diagram: Appointment Booking Subsystem");

  xml += body("The appointment booking subsystem is the operational core of BeautyNest. Figure 4.4 presents the detailed Level 2 decomposition of Process 4.0, delineating every computational step involved in scheduling a home beauty session.");

  xml += figureImage("rId12", 5486400, 2970000, "Figure 4.4: Level 2 DFD - Appointment Booking Subsystem");

  xml += body("The booking workflow executes across four distinct functional phases:");

  xml += bullet("Sub-process 4.1 (Select Service & Professional): The customer browses the verified catalog of services and either selects a preferred stylist or chooses 'Any Available Professional', fetching details from Data Store D2.");

  xml += bullet("Sub-process 4.2 (Verify Date/Time & Availability): Queries Data Store D3 to ensure the selected beautician does not possess an active, overlapping booking during the requested time window.");

  xml += bullet("Sub-process 4.3 (Validate Service Area Pincode & Address): Verifies the delivery pincode against the active service areas table (e.g., Koramangala 560034, Indiranagar 560038, MG Road 560001). If valid, customer delivery coordinates and landmark instructions are captured.");

  xml += bullet("Sub-process 4.4 (Compute Pricing & Generate Booking Code): Computes the final payable amount, applies package or loyalty discounts, generates an immutable alphanumeric booking reference code (e.g., BN1001), and commits the transaction to Data Store D4.");

  /* ------------------------------------------------------------------ *
   * 4.2.6 Level 2 DFD - Custom Design & Quotation Negotiation
   * ------------------------------------------------------------------ */
  xml += h3("4.2.6 Level 2 Data Flow Diagram: Custom Design & Quotation Subsystem");

  xml += body("In traditional salon platforms, customers are restricted to rigid, predefined service menus. BeautyNest overcomes this barrier through an interactive custom design and quote negotiation pipeline, modeled in Figure 4.5.");

  xml += figureImage("rId13", 5486400, 2970000, "Figure 4.5: Level 2 DFD - Custom Design & Quotation Subsystem");

  xml += body("The custom design lifecycle progresses through the following sequential operations:");

  xml += bullet("Sub-process 3.1 (Upload Reference Image & Custom Notes): The customer uploads inspiration photographs of complex nail art or bridal mehendi patterns, specifies material requirements, and sets an expected budget threshold.");

  xml += bullet("Sub-process 3.2 (Record Quote Request & Notify Provider): The platform logs the request in Data Store D5 with status 'Sent' and alerts qualified beauty professionals.");

  xml += bullet("Sub-process 3.3 (Review Request & Submit Provider Quotation): The beautician inspects the reference image, evaluates complexity, and enters a competitive price quote. The record is updated to 'Quoted'.");

  xml += bullet("Sub-process 3.4 (Customer Review, Accept & Booking Conversion): The customer reviews the quotation. Upon acceptance, the quote is seamlessly transformed into an active appointment booking in Data Store D4.");

  /* ------------------------------------------------------------------ *
   * 4.2.7 Level 2 DFD - Accessories E-Commerce & Order Management
   * ------------------------------------------------------------------ */
  xml += h3("4.2.7 Level 2 Data Flow Diagram: Accessories E-Commerce & Order Subsystem");

  xml += body("The accessories marketplace provides an integrated retail experience, allowing customers to purchase matching jewelry and hair styling products. Figure 4.6 illustrates the Level 2 DFD for Process 6.0.");

  xml += figureImage("rId14", 5486400, 2970000, "Figure 4.6: Level 2 DFD - Accessories E-Commerce & Order Subsystem");

  xml += body("The accessories purchasing cycle encompasses:");

  xml += bullet("Sub-process 6.1 (Browse Catalog & Stock Verification): Queries Data Store D6a (accessories) to render items with real-time stock availability, preventing checkout of depleted items.");

  xml += bullet("Sub-process 6.2 (Manage Cart Items & Quantity Update): Handles adding, incrementing, decrementing, and removing items in Data Store D6b (cart_items), recalculating order subtotals.");

  xml += bullet("Sub-process 6.3 (Enter Delivery Info & Split / Card Payment): Captures customer delivery address, contact phone, and payment mode (home payment or digital gateway simulation).");

  xml += bullet("Sub-process 6.4 (Confirm Order, Deduct Stock & Generate Receipt): Commits the new order to Data Store D6c, atomically decrements inventory counts in D6a, clears the customer's cart, and renders the verifiable digital receipt.");

  /* ------------------------------------------------------------------ *
   * 4.3 Entity-Relationship (ER) Modeling
   * ------------------------------------------------------------------ */
  xml += h2("4.3 ENTITY-RELATIONSHIP (ER) MODELING");

  xml += h3("4.3.1 Conceptual Relational Schema");

  xml += body("The data architecture of BeautyNest is designed as a fully normalized relational schema, enforcing structural integrity, preventing data anomalies, and guaranteeing referential integrity via SQLite foreign key constraints. The schema models seventeen core entity sets encompassing user authentication, catalog management, scheduling, quotation negotiation, group passes, retail commerce, and customer gamification.");

  xml += figureImage("rId15", 5600000, 3800000, "Figure 4.7: Complete Entity-Relationship (ER) Diagram of BeautyNest");

  xml += h3("4.3.2 Cardinality and Multiplicity Analysis");

  xml += body("The associations between entities in Figure 4.7 exhibit the following rigorous cardinality relationships:");

  xml += bullet("Users to Sessions (1 : N): A single user may authenticate across multiple concurrent browser sessions, each uniquely identified by an active cryptographic session token.");

  xml += bullet("Users to Bookings (1 : N): A customer entity can initiate multiple service appointment bookings over time, whereas each individual booking belongs strictly to one customer.");

  xml += bullet("Providers to Bookings (1 : N): A service provider can be assigned to multiple independent appointment bookings across distinct calendar slots.");

  xml += bullet("Providers to Services (N : M via provider_services): A provider can offer multiple specialized services (e.g., both Nail Art and Mehendi), and a given service category can be serviced by multiple providers.");

  xml += bullet("Users to Orders (1 : N): A customer can place multiple e-commerce accessory orders, each tracked by a distinct order code.");

  xml += bullet("Orders to Order Items (1 : N): An individual order comprises one or more line items, each referencing product name, unit price, and purchased quantity.");

  xml += bullet("Users to Cart Items (1 : N): An active user maintains zero or more staged products in their shopping cart prior to checkout.");

  xml += bullet("Users to Quotes (1 : N): Customers can upload multiple distinct custom design quote requests, each evaluated by prospective providers.");

  xml += bullet("Users to Packages and Passes (1 : N): Customers can construct customized glam packages or subscribe to GlamPass group memberships.");

  xml += bullet("Users to Reviews (1 : N): Customers submit verified ratings and qualitative reviews following completed appointments.");

  /* ------------------------------------------------------------------ *
   * 4.4 UML Behavioral and Structural Diagrams
   * ------------------------------------------------------------------ */
  xml += h2("4.4 UNIFIED MODELING LANGUAGE (UML) DIAGRAMS");

  xml += h3("4.4.1 UML Use Case Diagram");

  xml += body("The UML Use Case Diagram defines the functional scope of BeautyNest from the perspective of its human actors: the Customer, the Beauty Service Provider, and the Administrator. Figure 4.8 visualizes the use cases and their interrelationships.");

  xml += figureImage("rId16", 5600000, 3650000, "Figure 4.8: Complete UML Use Case Diagram of BeautyNest");

  xml += body("As shown in Figure 4.8, the system encompasses sixteen comprehensive use case interactions:");

  xml += bullet("Customer Use Cases: Register & Authenticate Account, Browse Services & Design Gallery, Upload Custom Design & Request Quote, Book Home Beauty Appointment, Build Glam Package & Passes, Manage Cart & Purchase Accessories, Split Group Payment, Track Orders & Recreate Looks, Submit Reviews & Redeem Points.");

  xml += bullet("Service Provider Use Cases: Maintain Professional Profile, Set Availability Schedule, Review Custom Quote Requests, Submit Price Quotations, Accept / Reject Bookings, Mark Service Completed.");

  xml += bullet("Administrator Use Cases: Verify and Approve Provider Registrations, Manage Service Catalog and Pricing, Audit Orders and Inventory Stocks, Review User Feedback Messages, Monitor System Metrics.");

  /* ------------------------------------------------------------------ *
   * 4.4.2 System Class Diagram
   * ------------------------------------------------------------------ */
  xml += h3("4.4.2 System Class Diagram");

  xml += body("The Class Diagram illustrates the object-oriented domain model and architectural encapsulation of BeautyNest. Classes represent domain entities, encapsulation boundaries, attributes, and operational member functions.");

  xml += figureImage("rId17", 5600000, 3650000, "Figure 4.9: System Class Diagram");

  xml += body("Key classes include:");

  xml += bullet("User (Base Class): Encapsulates fundamental account attributes (id, name, email, role, points) and authentication methods (register, login, updateProfile, logout).");

  xml += bullet("Customer (Subclass): Extends User with delivery coordinates (address, city, pincode) and transactional methods (bookAppointment, requestCustomQuote, buildGlamPackage, purchaseAccessories).");

  xml += bullet("ServiceProvider (Subclass): Extends User with professional credentials (specialty, experienceYears, rating, available) and scheduling operations (setSchedule, submitQuote, acceptBooking).");

  xml += bullet("Administrator (Subclass): Extends User with elevated administrative capabilities (approveProvider, manageInventory, setServicePricing, generateReport).");

  xml += bullet("Booking & Order (Transactional Classes): Model appointment reservations and physical merchandise shipments, implementing lifecycle state transitions.");

  /* ------------------------------------------------------------------ *
   * 4.4.3 Sequence Diagrams
   * ------------------------------------------------------------------ */
  xml += h3("4.4.3 UML Sequence Diagrams");

  xml += body("Sequence diagrams capture the dynamic, time-ordered progression of messages exchanged between system participants during critical use case executions.");

  xml += h4("1. Appointment Booking Sequence Diagram");
  xml += figureImage("rId18", 5486400, 3200000, "Figure 4.10: Sequence Diagram - Service Appointment Booking");
  xml += body("Figure 4.10 illustrates the end-to-end execution flow of an appointment booking: from user service selection, through AJAX API dispatch, backend pincode and conflict validation, database persistence, provider alert notification, to client-side confirmation rendering.");

  xml += h4("2. Custom Design & Quotation Negotiation Sequence Diagram");
  xml += figureImage("rId19", 5486400, 2970000, "Figure 4.11: Sequence Diagram - Custom Design & Quotation Negotiation");
  xml += body("Figure 4.11 models the bidirectional negotiation flow: the customer submits an uploaded image and target budget, the backend notifies providers, a provider reviews the design and returns a customized price, and the customer accepts the quote to auto-generate a booking.");

  xml += h4("3. Accessories Cart & Checkout Sequence Diagram");
  xml += figureImage("rId20", 5486400, 2970000, "Figure 4.12: Sequence Diagram - Accessories Cart & Checkout");
  xml += body("Figure 4.12 demonstrates the shopping cart and checkout sequence, showcasing real-time inventory verification, atomic stock deduction, cart clearing, and instant digital receipt creation.");

  /* ------------------------------------------------------------------ *
   * 4.4.4 Activity Diagrams
   * ------------------------------------------------------------------ */
  xml += h3("4.4.4 UML Activity Diagrams");

  xml += body("Activity diagrams illustrate the procedural control flow, decision branches, and concurrent pathways involved in operational system workflows.");

  xml += h4("1. Appointment Booking Activity Diagram");
  xml += figureImage("rId21", 5200000, 3800000, "Figure 4.13: Activity Diagram - Appointment Booking Process");
  xml += body("Figure 4.13 models the step-by-step decision flow of booking a beautician, highlighting the decision node evaluating whether the user's location falls within supported Bangalore pincodes.");

  xml += h4("2. Accessories E-Commerce Activity Diagram");
  xml += figureImage("rId22", 5200000, 3800000, "Figure 4.14: Activity Diagram - Accessories Purchase & Checkout");
  xml += body("Figure 4.14 traces the customer retail journey, including inventory stock checks, quantity adjustments, address input, and digital receipt generation.");

  /* ------------------------------------------------------------------ *
   * 4.4.5 State Machine Diagrams
   * ------------------------------------------------------------------ */
  xml += h3("4.4.5 UML State Machine Diagrams");

  xml += body("State machine diagrams depict the dynamic lifecycle states, transitions, guard conditions, and triggers governing core domain entities.");

  xml += h4("1. Appointment Booking Lifecycle State Machine");
  xml += figureImage("rId23", 5486400, 2510000, "Figure 4.15: State Machine Diagram - Appointment Booking Lifecycle");
  xml += body("Figure 4.15 illustrates the transitions of a booking from its creation (Pending) through provider acceptance (Accepted), appointment start (In Progress), and completion (Completed), alongside termination pathways for rejection or cancellation.");

  xml += h4("2. Accessories Order Lifecycle State Machine");
  xml += figureImage("rId24", 5486400, 2510000, "Figure 4.16: State Machine Diagram - Accessories Order Lifecycle");
  xml += body("Figure 4.16 traces an order from initial placement (Placed), through administrative verification (Processing), dispatch (Shipped), to final doorstep delivery (Delivered).");

  /* ------------------------------------------------------------------ *
   * 4.5 Database Design & Complete Data Dictionary
   * ------------------------------------------------------------------ */
  xml += h2("4.5 DATABASE DESIGN AND COMPLETE DATA DICTIONARY");

  xml += body("The BeautyNest database is implemented using SQLite in Write-Ahead Logging (WAL) mode, guaranteeing high-throughput concurrent reads and ACID transactional integrity. Below is the comprehensive data dictionary detailing every table, column, data type, constraint, and description.");

  // Table 4.1: users
  xml += h3("Table 4.1: users Table");
  xml += table(
    ["Column Name", "Data Type", "Constraints", "Default", "Description"],
    [
      ["id", "INTEGER", "PRIMARY KEY AUTOINCREMENT", "None", "Unique identifier for each user"],
      ["name", "TEXT", "NOT NULL", "None", "Full name of the user"],
      ["email", "TEXT", "NOT NULL, UNIQUE", "None", "Email address used for account sign-in"],
      ["phone", "TEXT", "NULLABLE", "None", "10-digit primary contact phone number"],
      ["password_hash", "TEXT", "NOT NULL", "None", "scrypt salt and hash string for credentials"],
      ["role", "TEXT", "NOT NULL", "'customer'", "Access role: customer, provider, or admin"],
      ["approval_status", "TEXT", "NOT NULL", "'approved'", "Status for providers: approved / pending"],
      ["gender", "TEXT", "NULLABLE", "None", "User gender identification"],
      ["points", "INTEGER", "NOT NULL", "0", "Accumulated loyalty rewards points"],
      ["address", "TEXT", "NULLABLE", "None", "Street address for home appointments / deliveries"],
      ["city", "TEXT", "NULLABLE", "None", "City of residence (default: Bengaluru)"],
      ["pincode", "TEXT", "NULLABLE", "None", "6-digit postal area code"],
      ["created_at", "TEXT", "NOT NULL", "datetime('now')", "Timestamp of account creation"]
    ],
    [1600, 1400, 2400, 1600, 2800]
  );

  // Table 4.2: sessions
  xml += h3("Table 4.2: sessions Table");
  xml += table(
    ["Column Name", "Data Type", "Constraints", "Default", "Description"],
    [
      ["token", "TEXT", "PRIMARY KEY", "None", "64-character hexadecimal secure session token"],
      ["user_id", "INTEGER", "NOT NULL, FK -> users(id)", "None", "Associated user account identifier"],
      ["created_at", "TEXT", "NOT NULL", "datetime('now')", "Timestamp when session was issued"],
      ["expires_at", "TEXT", "NOT NULL", "None", "Timestamp when session token expires (30 days)"]
    ],
    [1600, 1400, 2400, 1600, 2800]
  );

  // Table 4.3: services
  xml += h3("Table 4.3: services Table");
  xml += table(
    ["Column Name", "Data Type", "Constraints", "Default", "Description"],
    [
      ["id", "INTEGER", "PRIMARY KEY AUTOINCREMENT", "None", "Unique identifier for service catalog item"],
      ["name", "TEXT", "NOT NULL", "None", "Name of service (e.g. Nail Art 1, Mehendi Design 4)"],
      ["category", "TEXT", "NOT NULL", "None", "Service classification: Nail Art, Mehendi, Hairstyling"],
      ["price", "INTEGER", "NOT NULL", "None", "Base service charge in Indian Rupees (INR)"],
      ["description", "TEXT", "NULLABLE", "None", "Detailed description of styling technique"],
      ["image", "TEXT", "NULLABLE", "None", "Relative path to showcase photograph"]
    ],
    [1600, 1400, 2400, 1600, 2800]
  );

  // Table 4.4: providers
  xml += h3("Table 4.4: providers Table");
  xml += table(
    ["Column Name", "Data Type", "Constraints", "Default", "Description"],
    [
      ["id", "INTEGER", "PRIMARY KEY AUTOINCREMENT", "None", "Unique identifier for provider profile"],
      ["user_id", "INTEGER", "NULLABLE, FK -> users(id)", "None", "Link to authenticated provider user account"],
      ["name", "TEXT", "NOT NULL", "None", "Professional name displayed to customers"],
      ["specialty", "TEXT", "NULLABLE", "None", "Primary domain: Nail Artist, Bridal Mehendi"],
      ["experience_years", "INTEGER", "NULLABLE", "None", "Years of professional styling experience"],
      ["rating", "REAL", "NULLABLE", "5.0", "Aggregated average star rating (1.0 - 5.0)"],
      ["bio", "TEXT", "NULLABLE", "None", "Professional biography and certifications"],
      ["available", "INTEGER", "NOT NULL", "1", "Active status flag (1=Available, 0=On Leave)"]
    ],
    [1600, 1400, 2400, 1600, 2800]
  );

  // Table 4.5: accessories
  xml += h3("Table 4.5: accessories Table");
  xml += table(
    ["Column Name", "Data Type", "Constraints", "Default", "Description"],
    [
      ["id", "INTEGER", "PRIMARY KEY AUTOINCREMENT", "None", "Unique product identifier"],
      ["name", "TEXT", "NOT NULL", "None", "Product title (e.g. Elegant Earrings 1, Bangles 2)"],
      ["category", "TEXT", "NOT NULL", "None", "Category: Earrings, Bangles, Hair Accessories"],
      ["price", "INTEGER", "NOT NULL", "None", "Retail price per item in Indian Rupees (INR)"],
      ["description", "TEXT", "NULLABLE", "None", "Material specifications and styling notes"],
      ["image", "TEXT", "NULLABLE", "None", "Relative path to product catalog photograph"],
      ["stock", "INTEGER", "NOT NULL", "10", "Available inventory stock quantity on hand"]
    ],
    [1600, 1400, 2400, 1600, 2800]
  );

  // Table 4.6: bookings
  xml += h3("Table 4.6: bookings Table");
  xml += table(
    ["Column Name", "Data Type", "Constraints", "Default", "Description"],
    [
      ["id", "INTEGER", "PRIMARY KEY AUTOINCREMENT", "None", "Internal sequential record ID"],
      ["code", "TEXT", "NOT NULL, UNIQUE", "None", "Human-readable reference code (e.g., BN1001)"],
      ["user_id", "INTEGER", "NULLABLE, FK -> users(id)", "None", "Identifier of customer who booked service"],
      ["name", "TEXT", "NOT NULL", "None", "Customer contact name"],
      ["phone", "TEXT", "NULLABLE", "None", "Customer contact telephone number"],
      ["service", "TEXT", "NOT NULL", "None", "Name of service or custom styling requested"],
      ["professional", "TEXT", "NULLABLE", "None", "Name of assigned beautician"],
      ["date", "TEXT", "NULLABLE", "None", "Appointment date (YYYY-MM-DD)"],
      ["time", "TEXT", "NULLABLE", "None", "Appointment start time slot (e.g., 10:00, 14:00)"],
      ["payment", "TEXT", "NULLABLE", "None", "Selected payment mode: 'home' or 'online'"],
      ["address", "TEXT", "NULLABLE", "None", "Full street address for home beauty service"],
      ["request", "TEXT", "NULLABLE", "None", "Special customization instructions from customer"],
      ["price", "INTEGER", "NOT NULL", "0", "Total payable booking price in INR"],
      ["status", "TEXT", "NOT NULL", "'Pending'", "Status: Pending, Accepted, In Progress, Completed, Rejected"],
      ["created_at", "TEXT", "NOT NULL", "datetime('now')", "Timestamp when booking was submitted"]
    ],
    [1600, 1400, 2400, 1600, 2800]
  );

  // Table 4.7: orders
  xml += h3("Table 4.7: orders Table");
  xml += table(
    ["Column Name", "Data Type", "Constraints", "Default", "Description"],
    [
      ["id", "INTEGER", "PRIMARY KEY AUTOINCREMENT", "None", "Internal order identifier"],
      ["code", "TEXT", "NOT NULL, UNIQUE", "None", "Order tracking reference code (e.g., ORD1001)"],
      ["user_id", "INTEGER", "NULLABLE, FK -> users(id)", "None", "Identifier of customer placing the order"],
      ["name", "TEXT", "NOT NULL", "None", "Recipient full name"],
      ["phone", "TEXT", "NULLABLE", "None", "Recipient contact phone number"],
      ["address", "TEXT", "NULLABLE", "None", "Delivery street address"],
      ["city", "TEXT", "NULLABLE", "None", "Delivery city (default: Bengaluru)"],
      ["pincode", "TEXT", "NULLABLE", "None", "Delivery postal pincode"],
      ["total", "INTEGER", "NOT NULL", "0", "Total order monetary value in INR"],
      ["status", "TEXT", "NOT NULL", "'Placed'", "Order status: Placed, Processing, Shipped, Delivered"],
      ["created_at", "TEXT", "NOT NULL", "datetime('now')", "Timestamp when order was confirmed"]
    ],
    [1600, 1400, 2400, 1600, 2800]
  );

  // Table 4.8: order_items
  xml += h3("Table 4.8: order_items Table");
  xml += table(
    ["Column Name", "Data Type", "Constraints", "Default", "Description"],
    [
      ["id", "INTEGER", "PRIMARY KEY AUTOINCREMENT", "None", "Unique item record ID"],
      ["order_id", "INTEGER", "NOT NULL, FK -> orders(id)", "None", "Associated parent order identifier"],
      ["name", "TEXT", "NOT NULL", "None", "Name of purchased accessory"],
      ["price", "INTEGER", "NOT NULL", "None", "Unit price in INR at time of purchase"],
      ["quantity", "INTEGER", "NOT NULL", "1", "Quantity of units ordered"]
    ],
    [1600, 1400, 2400, 1600, 2800]
  );

  // Table 4.9: cart_items & wishlist_items
  xml += h3("Table 4.9: cart_items & wishlist_items Tables");
  xml += table(
    ["Column Name", "Data Type", "Constraints", "Default", "Description"],
    [
      ["id", "INTEGER", "PRIMARY KEY AUTOINCREMENT", "None", "Unique line item identifier"],
      ["user_id", "INTEGER", "NOT NULL, FK -> users(id)", "None", "Owner user account identifier"],
      ["accessory_id", "INTEGER", "NULLABLE", "None", "Reference to accessories table"],
      ["name", "TEXT", "NOT NULL", "None", "Product title"],
      ["price", "INTEGER", "NOT NULL", "None", "Product unit price"],
      ["quantity", "INTEGER", "NOT NULL", "1", "Quantity in cart (cart_items only)"]
    ],
    [1600, 1400, 2400, 1600, 2800]
  );

  // Table 4.10: quotes
  xml += h3("Table 4.10: quotes Table");
  xml += table(
    ["Column Name", "Data Type", "Constraints", "Default", "Description"],
    [
      ["id", "INTEGER", "PRIMARY KEY AUTOINCREMENT", "None", "Unique quote record ID"],
      ["user_id", "INTEGER", "NULLABLE, FK -> users(id)", "None", "Customer requesting quotation"],
      ["service", "TEXT", "NOT NULL", "None", "Requested service category (e.g., Bridal Mehendi)"],
      ["request", "TEXT", "NOT NULL", "None", "Detailed styling notes and design preferences"],
      ["budget", "INTEGER", "NOT NULL", "None", "Customer's anticipated budget in INR"],
      ["provider_quote", "INTEGER", "NOT NULL", "0", "Price quoted by service provider in INR"],
      ["status", "TEXT", "NOT NULL", "'Sent'", "Quote status: Sent, Quoted, Accepted, Declined"],
      ["created_at", "TEXT", "NOT NULL", "datetime('now')", "Timestamp when quote was created"]
    ],
    [1600, 1400, 2400, 1600, 2800]
  );

  // Table 4.11: packages & passes
  xml += h3("Table 4.11: packages & passes Tables");
  xml += table(
    ["Column Name", "Data Type", "Constraints", "Default", "Description"],
    [
      ["id", "INTEGER", "PRIMARY KEY AUTOINCREMENT", "None", "Unique package/pass identifier"],
      ["user_id", "INTEGER", "NULLABLE, FK -> users(id)", "None", "Associated customer identifier"],
      ["name / pass_name", "TEXT", "NOT NULL", "None", "Custom bundle title or GlamPass tier name"],
      ["items", "TEXT", "NULLABLE", "None", "JSON-encoded array of bundled service/accessory IDs"],
      ["total / price", "INTEGER", "NOT NULL", "0", "Total discounted package or pass price in INR"],
      ["status", "TEXT", "NOT NULL", "'Created'", "Package/Pass status: Created, Active, Expired"],
      ["created_at", "TEXT", "NOT NULL", "datetime('now')", "Timestamp of package creation"]
    ],
    [1600, 1400, 2400, 1600, 2800]
  );

  // Table 4.12: service_areas, rewards & reviews
  xml += h3("Table 4.12: service_areas, rewards & reviews Tables");
  xml += table(
    ["Table", "Primary Key", "Key Attributes", "Description"],
    [
      ["service_areas", "pincode (TEXT)", "area (TEXT), available (INTEGER)", "Defines geographic coverage zones in Bengaluru"],
      ["rewards", "id (TEXT)", "title, description, cost, icon, active", "Defines gamified loyalty rewards redeemable with points"],
      ["reward_redemptions", "id (INTEGER)", "user_id, reward_id, cost, status", "Tracks historical points redemptions by customers"],
      ["reviews", "id (INTEGER)", "user_id, name, service, rating, review", "Maintains authentic customer feedback and star ratings"],
      ["contact_messages", "id (INTEGER)", "name, email, phone, subject, message", "Stores contact inquiries and support tickets for admin"],
      ["split_payments", "id (INTEGER)", "user_id, total, members, per_person", "Records group booking cost sharing calculations"]
    ],
    [1800, 1800, 3200, 3000]
  );

  /* ------------------------------------------------------------------ *
   * 4.6 User Interface Architecture & Site Navigation Map
   * ------------------------------------------------------------------ */
  xml += h2("4.6 USER INTERFACE ARCHITECTURE AND SITE NAVIGATION MAP");

  xml += body("The user interface architecture of BeautyNest follows modern progressive disclosure principles, ensuring that customers, beauty professionals, and administrators can navigate between complex workflows effortlessly.");

  xml += figureImage("rId25", 5600000, 3450000, "Figure 4.17: System User Interface Navigation and Screen Hierarchy");

  xml += body("Figure 4.17 visualizes the screen hierarchy and page transition pathways:");

  xml += bullet("Public / Guest Tier: Accessible without authentication, featuring the landing page (index.html, home.html), complete service catalog (services.html), design gallery, accessories storefront (accessories.html), service area checker (service-area.html), and contact forms (contact.html).");

  xml += bullet("Authentication Gateway: Houses user registration (register.html) and sign-in (login.html), with role-based routing upon successful credential validation.");

  xml += bullet("Customer Workflow: Guides users through appointment booking (booking.html), booking confirmation (booking-confirmation.html), custom design uploads (custom-design.html), package builder (beautynest-package.html), GlamPass group booking (beautynest-pass.html), split payment calculations (split-payment.html), shopping cart (cart.html), checkout (checkout.html), order tracking (order-tracking.html), digital receipt (beauty-receipt.html), previous look recreation (previous-look.html), and customer profile (profile.html).");

  xml += bullet("Provider Workflow: Houses provider schedule planning (provider-calendar.html), booking request management (provider-bookings.html), profile editing, and quotation bidding (custom-quote.html).");

  xml += bullet("Administrator Control Center: Centralized portal (admin-dashboard.html) for system-wide auditing, provider account verification, service pricing updates, inventory stock management, and platform analytics.");

  xml += h2("CHAPTER 4 CONCLUSION");

  xml += body("This chapter provided a rigorous and comprehensive system design for BeautyNest. Beginning with multi-tier architecture modeling, the system's operational flows were decomposed across Context (Level 0), Level 1, and three specialized Level 2 Data Flow Diagrams. Entity-Relationship modeling established the normalized relational schema across seventeen discrete tables, fortified by complete data dictionary specifications. UML structural and behavioral diagrams—including use cases, class diagrams, sequence diagrams, activity diagrams, and state machine diagrams—fully documented the dynamic execution characteristics of the platform. Finally, the user interface hierarchy mapped out intuitive navigation pathways, providing a robust engineering blueprint for implementation.");

  return xml;
}

module.exports = { getChapter4ExpansionXml };
