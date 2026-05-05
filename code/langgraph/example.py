"""
LangGraph Basics - a beginner-friendly walkthrough.

LangGraph models your application as a directed graph:

    State           -- a typed dict that flows between nodes
    Node            -- a Python function that reads state and returns updates
    Edge            -- a connection from one node to the next
    Conditional edge - picks the next node based on the current state

This example builds a tiny "support triage" graph:

      START -> classify -> [ answer | escalate ] -> END

The classifier decides whether the question is simple ("answer" node)
or hard / sensitive ("escalate" node). No real LLM call is required so
you can run it without an API key.

Run:
    pip install langgraph
    python example.py
"""

from typing import Literal, TypedDict

from langgraph.graph import StateGraph, START, END


# ---------------------------------------------------------------------------
# 1. Define the State that flows through the graph
# ---------------------------------------------------------------------------
class TicketState(TypedDict, total=False):
    question: str
    category: Literal["simple", "complex"]
    reply: str


# ---------------------------------------------------------------------------
# 2. Define the nodes - plain Python functions
#    Each one returns a dict of fields to merge into the state.
# ---------------------------------------------------------------------------
def classify(state: TicketState) -> TicketState:
    q = state["question"].lower()
    is_complex = any(word in q for word in ("refund", "lawsuit", "broken", "angry"))
    category = "complex" if is_complex else "simple"
    print(f"[classify]  -> {category}")
    return {"category": category}


def answer(state: TicketState) -> TicketState:
    reply = (
        "Hi! Thanks for reaching out. Here is a quick answer to your "
        f"question: '{state['question']}'. Let us know if that helps!"
    )
    print("[answer]    -> auto-reply written")
    return {"reply": reply}


def escalate(state: TicketState) -> TicketState:
    reply = (
        "Thanks for getting in touch. Your case has been escalated to a "
        "human agent who will follow up shortly."
    )
    print("[escalate]  -> sent to human agent")
    return {"reply": reply}


# ---------------------------------------------------------------------------
# 3. Define the routing function for the conditional edge
# ---------------------------------------------------------------------------
def route_after_classify(state: TicketState) -> Literal["answer", "escalate"]:
    return "answer" if state["category"] == "simple" else "escalate"


# ---------------------------------------------------------------------------
# 4. Build, compile and run the graph
# ---------------------------------------------------------------------------
def build_app():
    g = StateGraph(TicketState)

    g.add_node("classify", classify)
    g.add_node("answer", answer)
    g.add_node("escalate", escalate)

    g.add_edge(START, "classify")
    g.add_conditional_edges(
        "classify",
        route_after_classify,
        {"answer": "answer", "escalate": "escalate"},
    )
    g.add_edge("answer", END)
    g.add_edge("escalate", END)

    return g.compile()


def main() -> None:
    app = build_app()

    questions = [
        "How do I change my password?",
        "I want a refund - my product arrived broken!",
    ]

    for q in questions:
        print("\n" + "=" * 60)
        print("Q:", q)
        result = app.invoke({"question": q})
        print("A:", result["reply"])


if __name__ == "__main__":
    main()
