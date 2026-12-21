---
title: "SQL & Database Normalization (1NF–3NF) for CPA ISC"
meta_description: "Master SQL queries and relational database normalization (1NF, 2NF, 3NF) for CPA ISC: primary vs foreign keys, ERD cardinality, and worked JOIN examples."
url: /blog/sql-database-normalization-1nf-2nf-3nf-cpa-isc
slug: sql-database-normalization-1nf-2nf-3nf-cpa-isc
target_query: "database normalization 1nf 2nf 3nf cpa isc"
last_reviewed: 2026-12-21
canonical: https://www.simplycpa.in/blog/sql-database-normalization-1nf-2nf-3nf-cpa-isc
redirects_from: []
draft_type: new
status: draft (not published)
---
# SQL & Database Normalization (1NF–3NF) for CPA ISC

**Short answer:** On **CPA ISC (Information Systems and Controls)**, relational database design and basic **SQL** are core blueprint skills because accountants increasingly extract and audit ERP data directly. Remember the **three normal forms** in one line: *"The key, the whole key, and nothing but the key"* — **1NF** eliminates repeating groups, **2NF** eliminates **partial dependencies** (on part of a composite key), and **3NF** eliminates **transitive dependencies** (non-key depending on another non-key).

For Indian commerce and CA candidates who have not coded before, ISC does **not** expect you to be a software engineer — you only need to read clean relational tables, spot normalization anomalies, and trace basic SELECT, JOIN, WHERE, and GROUP BY queries!

**On this page**

1. Primary keys, foreign keys & referential integrity
2. Database normalization: 1NF, 2NF, and 3NF (worked example)
3. Entity-Relationship Diagram (ERD) cardinality (1:1, 1:N, M:N)
4. Essential SQL clauses & JOIN types tested on CPA ISC
5. Worked CPA ISC SQL query example

## 1. Primary Keys, Foreign Keys & Referential Integrity

In a relational database (such as SQL Server, PostgreSQL, or Oracle powering an ERP):
- **Table (Relation):** Stores data about one entity (e.g., Customers, Invoices, Inventory). Rows are **records (tuples)**; columns are **attributes (fields)**.
- **Primary Key (PK):** A column (or combination of columns — a **composite key**) that **uniquely identifies every row** in a table. Rule: a Primary Key can **never be NULL** and can **never contain duplicates** (*Entity Integrity*).
- **Foreign Key (FK):** A column in one table that references the **Primary Key** of another table to link them together (e.g., Customer_ID inside the Invoices table links each invoice to Customers).
- **Referential Integrity:** A database rule ensuring every Foreign Key value must **match an existing Primary Key** in the parent table (or be NULL) — preventing "orphan records" like an invoice billed to a non-existent customer!

## 2. Normalization: 1NF, 2NF, and 3NF Explained

**Why normalize?** Storing all data in one giant spreadsheet creates **data redundancy** and three **anomalies**:
- **Insertion anomaly:** Cannot add a new product until a customer buys it.
- **Update anomaly:** Changing a customer's address requires updating 50 invoice rows (missing one causes inconsistent data!).
- **Deletion anomaly:** Deleting the only invoice for a customer accidentally erases the customer's address too.

| Normal Form | Rule to Satisfy | What Problem It Eliminates |
|---|---|---|
| **1NF (First Normal Form)** | Every cell holds a **single atomic value** (no multi-valued lists like "Item1, Item2" in one cell) and every row has a Primary Key | **Repeating groups** and non-atomic cells |
| **2NF (Second Normal Form)** | Already in 1NF **AND** every non-key attribute depends on the **ENTIRE** Primary Key (only relevant when the PK is a **composite key**!) | **Partial dependencies** (e.g., Product_Name depending only on Product_ID, not on (Invoice_ID, Product_ID)) |
| **3NF (Third Normal Form)** | Already in 2NF **AND** **no** non-key attribute depends on another non-key attribute | **Transitive dependencies** (e.g., Invoice_ID → Customer_ID → Customer_City: move Customer_City to the Customers table!) |

**Classic ISC Trick:** If a table is in 1NF and has a **single-column Primary Key** (not composite), it is **automatically in 2NF**!

## 3. ERD Cardinality (1:1, 1:N, M:N)

Entity-Relationship Diagrams (ERDs) show how tables connect:
- **One-to-One (1:1):** One employee has one company-assigned laptop.
- **One-to-Many (1:N):** One customer can place **many** sales orders, while each sales order belongs to **one** customer. *(Put the Foreign Key on the **"Many"** side — i.e., Customer_ID goes inside Sales_Orders!)*
- **Many-to-Many (M:N):** One sales order can include **many** products, and one product appears on **many** sales orders. *(Relational databases cannot link M:N directly — you MUST insert a **junction / associative table** like Order_Line_Items with a composite key (Order_ID, Product_ID)!)*

## 4. Essential SQL Clauses & JOIN Types

SQL (**Structured Query Language**) splits into **DDL** (Data Definition: CREATE, ALTER, DROP), **DML** (Data Manipulation: SELECT, INSERT, UPDATE, DELETE), and **DCL** (Data Control: GRANT, REVOKE). On ISC, focus on **querying (SELECT)**:

- **SELECT:** Which columns to display (e.g., Customer_Name, SUM(Amount)).
- **FROM:** Which table(s) to pull from.
- **JOIN:** How to combine two tables on a matching key:
  - **INNER JOIN:** Returns **only** rows that match in **both** tables.
  - **LEFT JOIN:** Returns **all** rows from the **left** table, plus matching rows from the right table (NULL if no match — great for auditing customers who have *no* payments or invoices with *no* shipping records!).
- **WHERE:** Filters **individual rows BEFORE** grouping.
- **GROUP BY:** Aggregates rows (used with SUM, COUNT, AVG, MIN, MAX).
- **HAVING:** Filters **grouped results AFTER** GROUP BY (e.g., HAVING SUM(Amount) > 50000).
- **ORDER BY:** Sorts output (ASC default or DESC).

## 5. Worked CPA ISC SQL Audit Example

**Scenario:** An auditor wants to list all **vendors** whose total 2026 payments in the Payments table exceed **$100,000**, sorted from largest to smallest.

```sql
SELECT v.Vendor_Name, SUM(p.Amount) AS Total_Paid
FROM Vendors v
INNER JOIN Payments p ON v.Vendor_ID = p.Vendor_ID
WHERE p.Payment_Date >= '2026-01-01' AND p.Payment_Date <= '2026-12-31'
GROUP BY v.Vendor_Name
HAVING SUM(p.Amount) > 100000
ORDER BY Total_Paid DESC;
```

**Spot the ISC exam trap:** Why could we not put SUM(p.Amount) > 100000 inside WHERE? Because WHERE filters raw rows **before** aggregation — aggregate filters like SUM() or COUNT() **must** go inside **HAVING**!

Pair this with [Database Management & Data Governance (CPA ISC)](/blog/database-management-data-governance-cpa-isc) and [ISC Exam Complete Guide](/blog/isc-exam-complete-guide).

## Frequently asked questions

### What is the difference between 2NF and 3NF in database normalization?

Second Normal Form (2NF) removes partial dependencies, where a non-key column depends on only part of a composite primary key. Third Normal Form (3NF) removes transitive dependencies, where a non-key column depends on another non-key column rather than directly on the primary key.

### What is the difference between WHERE and HAVING in SQL?

WHERE filters individual rows before any grouping or aggregation occurs. HAVING filters aggregated groups after GROUP BY has been applied (for example, filtering groups where SUM(Amount) exceeds $100,000).

### How does a relational database resolve a Many-to-Many (M:N) relationship?

By creating an associative (junction) table between the two entities that contains the primary keys of both tables as foreign keys (typically combined as a composite primary key), turning one M:N relationship into two 1:N relationships.

### When should an auditor use a LEFT JOIN instead of an INNER JOIN in SQL?

Use a LEFT JOIN when you want to keep all records from the primary (left) table even when no matching record exists in the right table — such as finding recorded sales invoices that have no matching shipping document (NULL match).

## Sources

- [AICPA — Uniform CPA Examination Blueprints (ISC — Information Systems & Data Management)](https://www.aicpa-cima.com/resources/download/learn-what-is-tested-on-the-cpa-exam)
- [PostgreSQL / ISO SQL Documentation — Relational Queries & Joins](https://www.postgresql.org/docs/current/tutorial-join.html)

## FAQPage JSON-LD

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What is the difference between 2NF and 3NF in database normalization?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Second Normal Form (2NF) removes partial dependencies, where a non-key column depends on only part of a composite primary key. Third Normal Form (3NF) removes transitive dependencies, where a non-key column depends on another non-key column rather than directly on the primary key."
      }
    },
    {
      "@type": "Question",
      "name": "What is the difference between WHERE and HAVING in SQL?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "WHERE filters individual rows before any grouping or aggregation occurs. HAVING filters aggregated groups after GROUP BY has been applied (for example, filtering groups where SUM(Amount) exceeds $100,000)."
      }
    },
    {
      "@type": "Question",
      "name": "How does a relational database resolve a Many-to-Many (M:N) relationship?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "By creating an associative (junction) table between the two entities that contains the primary keys of both tables as foreign keys (typically combined as a composite primary key), turning one M:N relationship into two 1:N relationships."
      }
    },
    {
      "@type": "Question",
      "name": "When should an auditor use a LEFT JOIN instead of an INNER JOIN in SQL?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Use a LEFT JOIN when you want to keep all records from the primary (left) table even when no matching record exists in the right table — such as finding recorded sales invoices that have no matching shipping document (NULL match)."
      }
    }
  ]
}
</script>
```
