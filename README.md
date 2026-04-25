# PrismForge 💎
### The Elite AI Frontend Architect

PrismForge is a professional-grade multi-agent system designed to take natural language descriptions and forge them into high-quality, responsive, and interactive frontend interfaces. Unlike standard generators, PrismForge uses a specialized chain of agents to plan, design, build, and review the code for a production-ready result.

---

## 🚀 Key Features

- **Multi-Agent Workflow**: A sophisticated LangGraph-powered pipeline (PM → UX Designer → UI Architect → Senior Developer → Quality Reviewer).
- **Elite Design Standards**: Generates premium layouts with modern aesthetics (glassmorphism, curated color palettes, Inter typography).
- **Live Interactive Preview**: Instantly view and interact with your generated site in a real browser environment.
- **Self-Contained Code**: Outputs clean, single-file HTML/CSS/JS with no heavy framework dependencies.
- **Supabase Integration**: Seamlessly saves your projects and user sessions.
- **Fast Generation**: Optimized to skip heavy image diffusion and focus purely on functional, beautiful code.

## 🛠️ Technology Stack

- **Backend**: Python 3.10+, FastAPI, LangGraph, LangChain
- **LLM**: Groq (Llama 3.3 70B / GPT-OSS 120B)
- **Frontend**: React, Framer Motion, Supabase Auth/DB
- **Styling**: Premium Vanilla CSS (Mobile-First)

---

## ⚙️ Setup Instructions

### 1. Clone the repository
```bash
git clone https://github.com/marimuthu003/PrismForge-an-full-frontend-design-architect-Agent.git
cd PrismForge
```

### 2. Backend Setup
1. Create a `.env` file in the root directory:
   ```env
   GROQ_API_KEY="your_groq_key"
   MODEL_NAME="llama-3.3-70b-versatile"
   SUPABASE_URL="your_supabase_url"
   SUPABASE_KEY="your_supabase_key"
   ```
2. Install dependencies and run:
   ```bash
   uv run uvicorn app.main:app --reload
   ```

### 3. Frontend Setup
1. Navigate to the frontend folder:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

---

## 🧠 The Agent Workflow

1. **Requirement Agent**: Acts as a Product Manager to extract deep specs.
2. **UX Agent**: Blueprints the information architecture and flow.
3. **UI Prompt Agent**: Defines the design system and visual style.
4. **Code Agent**: Forges the high-quality HTML/CSS/JS.
5. **Review Agent**: Critiques the code for responsiveness and quality, triggering retries if necessary.

---

## 🎨 Design Philosophy
PrismForge prioritizes **functional beauty**. Every generated site follows a strict hierarchy of typography, spacing, and accessibility, ensuring the results look like they were built by a human senior engineer at a top tech company.

---

Built with ❤️ by [Marimuthu](https://github.com/marimuthu003)
