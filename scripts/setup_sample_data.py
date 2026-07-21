import os
import sqlite3
import pandas as pd

DATA_DIR = os.path.join(os.path.dirname(os.path.dirname(__file__)), "data")
os.makedirs(DATA_DIR, exist_ok=True)

# 1. Create sample_sales.csv
sales_data = [
    {"Transaction_ID": "TX-1001", "Date": "2026-01-15", "Region": "North America", "Product_Line": "Enterprise AI Assistant", "Units_Sold": 12, "Unit_Price": 5000, "Revenue": 60000, "Customer_Segment": "Enterprise", "Satisfaction_Score": 4.8},
    {"Transaction_ID": "TX-1002", "Date": "2026-01-20", "Region": "Europe", "Product_Line": "Cloud RAG Gateway", "Units_Sold": 25, "Unit_Price": 2200, "Revenue": 55000, "Customer_Segment": "Mid-Market", "Satisfaction_Score": 4.5},
    {"Transaction_ID": "TX-1003", "Date": "2026-02-02", "Region": "Asia Pacific", "Product_Line": "Enterprise AI Assistant", "Units_Sold": 18, "Unit_Price": 4800, "Revenue": 86400, "Customer_Segment": "Enterprise", "Satisfaction_Score": 4.9},
    {"Transaction_ID": "TX-1004", "Date": "2026-02-14", "Region": "North America", "Product_Line": "Vision OCR Suite", "Units_Sold": 40, "Unit_Price": 1500, "Revenue": 60000, "Customer_Segment": "SMB", "Satisfaction_Score": 4.2},
    {"Transaction_ID": "TX-1005", "Date": "2026-03-01", "Region": "Latin America", "Product_Line": "Cloud RAG Gateway", "Units_Sold": 15, "Unit_Price": 2400, "Revenue": 36000, "Customer_Segment": "Mid-Market", "Satisfaction_Score": 4.6},
    {"Transaction_ID": "TX-1006", "Date": "2026-03-18", "Region": "Europe", "Product_Line": "Enterprise AI Assistant", "Units_Sold": 30, "Unit_Price": 5200, "Revenue": 156000, "Customer_Segment": "Enterprise", "Satisfaction_Score": 4.95},
    {"Transaction_ID": "TX-1007", "Date": "2026-04-05", "Region": "Asia Pacific", "Product_Line": "Text-to-SQL Engine", "Units_Sold": 22, "Unit_Price": 3100, "Revenue": 68200, "Customer_Segment": "Enterprise", "Satisfaction_Score": 4.7},
    {"Transaction_ID": "TX-1008", "Date": "2026-04-22", "Region": "North America", "Product_Line": "Text-to-SQL Engine", "Units_Sold": 35, "Unit_Price": 3000, "Revenue": 105000, "Customer_Segment": "Enterprise", "Satisfaction_Score": 4.85},
    {"Transaction_ID": "TX-1009", "Date": "2026-05-10", "Region": "Europe", "Product_Line": "Vision OCR Suite", "Units_Sold": 50, "Unit_Price": 1400, "Revenue": 70000, "Customer_Segment": "SMB", "Satisfaction_Score": 4.3},
    {"Transaction_ID": "TX-1010", "Date": "2026-06-01", "Region": "North America", "Product_Line": "Enterprise AI Assistant", "Units_Sold": 28, "Unit_Price": 5500, "Revenue": 154000, "Customer_Segment": "Enterprise", "Satisfaction_Score": 5.0}
]

df_sales = pd.DataFrame(sales_data)
sales_csv_path = os.path.join(DATA_DIR, "sample_sales.csv")
df_sales.to_csv(sales_csv_path, index=False)

# 2. Create sample_contract.txt (SLA Document)
contract_content = """ENTERPRISE AI SOFTWARE MASTER SERVICES AGREEMENT (MSA)
Document Ref: MSA-2026-AI-998
Effective Date: January 1, 2026
Parties: Global AI Dynamics Inc. ("Provider") and Zenith Financial Services Corp ("Client")

1. SCOPE OF SERVICES
Provider agrees to deliver and maintain the Enterprise AI Knowledge Assistant platform, including Retrieval-Augmented Generation (RAG), Text-to-SQL query processing, custom vision OCR capabilities, and automated python analytics sandboxing.

2. SERVICE LEVEL AGREEMENT (SLA) & UPTIME GUARANTEE
- Target Uptime: 99.9% availability during core operational hours (08:00 to 20:00 EST).
- Maximum Permissible Unplanned Downtime: Less than 43 minutes per calendar month.
- Response Time SLA: Severity 1 (Critical) - 15 minutes response time; Severity 2 (Major) - 1 hour response time.

3. DATA PRIVACY & COMPLIANCE
- All vectors, cached memory embeddings, and SQL query logs are encrypted at rest using AES-256 and in transit using TLS 1.3.
- Compliance Certifications: SOC2 Type II, ISO 27001, and GDPR compliant storage partitions.
- Zero Data Retention Policy: Provider guarantees client query data will NEVER be utilized for training public foundational LLM models.

4. PRICING & PAYMENT TERMS
- Annual Platform Base License Fee: $120,000 USD billed annually in advance.
- Vector Storage Tier: Up to 50,000 document vector embeddings included. Additional 10,000 embeddings at $250/month.
- Late Payment Interest: 1.5% per month on overdue invoices after 30 days.

5. TERMINATION & RENEWAL
- Either party may terminate this Agreement with 60 days written notice prior to the end of the 12-month term.
"""

contract_path = os.path.join(DATA_DIR, "sample_contract.txt")
with open(contract_path, "w", encoding="utf-8") as f:
    f.write(contract_content)

# 3. Create sample_meeting.txt
meeting_content = """EXECUTIVE MEETING TRANSCRIPT: Q3 AI PRODUCT & ARCHITECTURE ALIGNMENT
Date: July 15, 2026
Participants: Sarah Connor (VP Product), David Miller (Principal AI Architect), Sahil (Senior AI Engineer), Elena Rostova (Lead Data Officer)

SUMMARY OF DISCUSSION:
1. Agentic RAG System Rollout:
   - David presented the benchmarks for the multi-agent RAG pipeline using hybrid BM25 + dense vector embeddings. Retrieval precision improved by 24% over single dense retrieval.
   - Action Item: Sahil to integrate ChromaDB/FAISS vector caching layer into the FastAPI backend by next week.

2. Text-to-SQL & Database Query Engine:
   - Elena highlighted that business users want instant analytical queries over Postgres and SQLite without writing SQL manually.
   - Action Item: Implement schema discovery and safe read-only SQL execution sandbox with automatic chart rendering.

3. Security & Code Sandbox:
   - Sarah raised security requirements regarding Python code execution for dynamic graphs.
   - Decision: Restrict execution to safe Python subprocess environment with pre-whitelisted modules (Pandas, Plotly, NumPy, Matplotlib).

4. Key Performance Targets for Q4:
   - Achieve sub-800ms initial response latency for standard document queries.
   - Deploy executive report PDF generation module for C-suite dashboard summaries.
"""

meeting_path = os.path.join(DATA_DIR, "sample_meeting.txt")
with open(meeting_path, "w", encoding="utf-8") as f:
    f.write(meeting_content)

# 4. Create enterprise.db SQLite Database
db_path = os.path.join(DATA_DIR, "enterprise.db")
conn = sqlite3.connect(db_path)
cursor = conn.cursor()

cursor.execute("DROP TABLE IF EXISTS employees")
cursor.execute("""
CREATE TABLE employees (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    department TEXT NOT NULL,
    role TEXT NOT NULL,
    salary REAL NOT NULL,
    hire_date TEXT NOT NULL,
    performance_rating REAL NOT NULL
)
""")

employees = [
    ("Alexander Wright", "AI & Data Science", "Principal AI Architect", 165000.00, "2023-03-15", 4.9),
    ("Samantha Reed", "AI & Data Science", "Senior RAG Engineer", 135000.00, "2024-01-10", 4.8),
    ("Michael Chang", "Software Engineering", "Full Stack Lead", 145000.00, "2022-08-01", 4.7),
    ("Emily Watson", "Product Management", "VP of Product", 175000.00, "2021-05-20", 4.95),
    ("Carlos Mendez", "Data Engineering", "Lead Database Architect", 140000.00, "2023-11-05", 4.6),
    ("Sahil Kumar", "AI & Data Science", "Agentic Systems Specialist", 150000.00, "2025-02-01", 5.0),
    ("Priya Sharma", "Security & DevOps", "Cloud Security Manager", 138000.00, "2024-06-15", 4.85),
    ("Lucas Bauer", "Sales & Marketing", "Enterprise Account Exec", 125000.00, "2023-09-12", 4.4)
]

cursor.executemany("""
INSERT INTO employees (name, department, role, salary, hire_date, performance_rating)
VALUES (?, ?, ?, ?, ?, ?)
""", employees)

cursor.execute("DROP TABLE IF EXISTS projects")
cursor.execute("""
CREATE TABLE projects (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    project_name TEXT NOT NULL,
    lead_name TEXT NOT NULL,
    budget REAL NOT NULL,
    status TEXT NOT NULL,
    completion_pct INTEGER NOT NULL
)
""")

projects = [
    ("Enterprise AI Knowledge Assistant", "Sahil Kumar", 250000.00, "In Progress", 85),
    ("Next-Gen RAG Vector Pipeline", "Samantha Reed", 180000.00, "Completed", 100),
    ("Text-to-SQL Autonomous Gateway", "Carlos Mendez", 140000.00, "In Progress", 60),
    ("Cloud Infrastructure Migration", "Priya Sharma", 300000.00, "Planning", 20),
    ("Vision Document OCR Upgrade", "Alexander Wright", 95000.00, "Completed", 100)
]

cursor.executemany("""
INSERT INTO projects (project_name, lead_name, budget, status, completion_pct)
VALUES (?, ?, ?, ?, ?)
""", projects)

conn.commit()
conn.close()

print(f"Sample data generated successfully in {DATA_DIR}!")
