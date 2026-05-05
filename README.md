# AI Frameworks: Pydantic, LangChain & LangGraph

A beginner-friendly session pack covering three Python frameworks that
sit at the heart of most modern LLM applications.

| Framework  | What it gives you                                          |
|------------|-------------------------------------------------------------|
| Pydantic   | Type-safe data models and runtime validation                |
| LangChain  | Composable building blocks (prompts, models, parsers, tools) |
| LangGraph  | Stateful, multi-step workflows for agents                   |

## What's inside

```
AI-Framework/
├── AI_Frameworks_Session.pptx   <- the slide deck (16 slides)
├── README.md                     <- this file
├── requirements.txt              <- Python dependencies
├── .gitignore
└── code/
    ├── pydantic/example.py       <- Pydantic basics
    ├── langchain/example.py      <- LangChain basics (needs OPENAI_API_KEY)
    └── langgraph/example.py      <- LangGraph basics (no API key required)
```

## Setup

```bash
# 1. Clone the repo
git clone https://github.com/aruunpsg/AI-Framework.git
cd AI-Framework

# 2. Create a virtual environment
python -m venv .venv
source .venv/bin/activate          # Windows: .venv\Scripts\activate

# 3. Install dependencies
pip install -r requirements.txt

# 4. (Only needed for the LangChain example) set your API key
export OPENAI_API_KEY=sk-...
```

## Run the examples

```bash
# Pydantic - validation, serialisation, JSON schema
python code/pydantic/example.py

# LangChain - prompt | model | parser, structured output, streaming
python code/langchain/example.py

# LangGraph - a tiny state machine with a conditional edge
python code/langgraph/example.py
```

## The slide deck

Open `AI_Frameworks_Session.pptx` in PowerPoint, Keynote, Google Slides
or LibreOffice Impress. The deck has 16 slides covering:

1. Title
2. Agenda
3. Why these frameworks matter
4. Pydantic - overview
5. Pydantic - code walkthrough
6. Pydantic - when to use
7. LangChain - overview
8. LangChain - code walkthrough
9. LangChain - when to use
10. LangGraph - overview
11. LangGraph - code walkthrough
12. LangGraph - when to use
13. How they fit together
14. Setup & installation
15. Resources & next steps
16. Q&A / Thank you

## Mental model

Think of the three frameworks as a small stack:

```
LangGraph  ->  the conductor: decides what runs next, keeps state
LangChain  ->  the instruments: prompts, models, parsers, tools
Pydantic   ->  the sheet music: shape of every input and output
```

You can use Pydantic on its own. You can use LangChain without
LangGraph for simple chains. You reach for LangGraph when your app
needs branching, retries, loops or human-in-the-loop steps.

## Resources

- Pydantic   - https://docs.pydantic.dev
- LangChain  - https://python.langchain.com
- LangGraph  - https://langchain-ai.github.io/langgraph

## License

MIT - feel free to use these slides and code in your own sessions.
