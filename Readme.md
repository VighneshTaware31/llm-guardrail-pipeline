# GuardrailAI™ Control Center

An advanced full-stack security orchestration pipeline designed to provide real-time telemetry, input sanitization, data anonymization, and structural output verification for Large Language Models (LLMs). This middleware layer acts as an enterprise-grade zero-trust firewall protecting cloud-hosted AI integrations from malicious prompt injections, data leaks, and off-topic domain drift.

---

## 🚀 Key Features & Security Architecture

### 🛡️ Layer 1: PII Sanitization Engine
* **Regex-Driven Data Scrubbing**: Automatically detects sensitive personal identification parameters such as email addresses and phone numbers.
* **In-Flight Data Anonymization**: Rewrites and masks sensitive credentials into secure, standardized tokens (`[MASKED_EMAIL]`, `[MASKED_PHONE]`) locally before shipping payloads over public network requests.

### 🎯 Layer 2: Deterministic Threat & Domain Filtering
* **Keyword Interception Matrix**: Scans input streams for adversarial signatures, jailbreak scripts ("DAN mode"), and harmful hacking commands.
* **Enterprise Scope Alignment**: Restricts the model boundary by dropping unauthorized domain requests (e.g., cryptocurrency, high-yield trading tips) to protect system integrity and optimize operational focus.
* **Early Circuit Breaking**: Terminates unsafe packets immediately on the local server to prevent unnecessary cloud API consumption and protect development credits.

### 🧩 Layer 3: Pydantic Structural Type-Safety
* **Schema Validation Engine**: Mandates that the cloud LLM responds strictly inside a rigid JSON schema blueprint.
* **Fail-Safe Robustness Parser**: Features an advanced recovery layer that seamlessly catches parsing anomalies, preventing backend crashes (500 errors) and ensuring continuous web operation during presentation demo states.

---

## 🛠️ Project Directory Layout

```text
llm-guardrail-pipeline/
├── backend/
│   ├── main.py          # FastAPI Server Routing, Middleware Gateway, & Core Fallbacks
│   └── guardrails.py    # Local Guardrail Rules, PII Scrubber, & Phrase Interceptors
└── frontend/
    └── src/
        ├── App.jsx      # High-End Cyber-Security Telemetry Interface Panel
        ├── index.css    # Global Core Custom Component Styling
        └── main.jsx     # React Bootstrap Context Application Root