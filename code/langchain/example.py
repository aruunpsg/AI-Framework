"""
LangChain Basics - a beginner-friendly walkthrough.

LangChain gives you small, composable building blocks for LLM apps:
    prompt template  ->  chat model  ->  output parser

You glue them together with the pipe operator (|) into a "chain"
that you can call with .invoke().

Run:
    pip install langchain langchain-openai langchain-core
    export OPENAI_API_KEY=sk-...
    python example.py
"""

from typing import List

from langchain_core.output_parsers import StrOutputParser
from langchain_core.prompts import ChatPromptTemplate
from langchain_openai import ChatOpenAI

# Pydantic is used by LangChain for structured outputs
from pydantic import BaseModel, Field


# ---------------------------------------------------------------------------
# 1. The simplest chain: prompt | model | parser
# ---------------------------------------------------------------------------
def demo_basic_chain() -> None:
    print("\n--- 1. Basic summariser chain ---")

    prompt = ChatPromptTemplate.from_messages(
        [
            ("system", "You are a concise tech writer. Reply in one sentence."),
            ("user", "Summarise the following text:\n\n{text}"),
        ]
    )
    model = ChatOpenAI(model="gpt-4o-mini", temperature=0)
    parser = StrOutputParser()

    chain = prompt | model | parser

    article = (
        "Pydantic is a Python library for data validation built on top of "
        "type hints. It is used heavily by FastAPI and many LLM frameworks "
        "to enforce that data flowing through an application matches a "
        "declared schema."
    )

    summary = chain.invoke({"text": article})
    print("Summary:", summary)


# ---------------------------------------------------------------------------
# 2. Structured output: ask the LLM for a Pydantic object directly
# ---------------------------------------------------------------------------
class MovieReview(BaseModel):
    """Schema for the LLM to fill in."""

    title: str = Field(description="The exact movie title")
    rating: int = Field(ge=1, le=5, description="Rating from 1 (worst) to 5 (best)")
    pros: List[str] = Field(description="Two or three short positive points")
    cons: List[str] = Field(description="Two or three short negative points")


def demo_structured_output() -> None:
    print("\n--- 2. Structured output with Pydantic ---")

    prompt = ChatPromptTemplate.from_messages(
        [
            ("system", "You are a helpful film critic."),
            ("user", "Write a short review for the movie: {movie}"),
        ]
    )

    model = ChatOpenAI(model="gpt-4o-mini", temperature=0.2)

    # with_structured_output returns a Runnable that yields a Pydantic instance
    structured = model.with_structured_output(MovieReview)
    chain = prompt | structured

    review: MovieReview = chain.invoke({"movie": "Inception"})
    print("type   :", type(review).__name__)
    print("title  :", review.title)
    print("rating :", review.rating)
    print("pros   :", review.pros)
    print("cons   :", review.cons)


# ---------------------------------------------------------------------------
# 3. Streaming the response token-by-token
# ---------------------------------------------------------------------------
def demo_streaming() -> None:
    print("\n--- 3. Streaming output ---")

    prompt = ChatPromptTemplate.from_template(
        "List three fun facts about {topic}, one per line."
    )
    chain = prompt | ChatOpenAI(model="gpt-4o-mini") | StrOutputParser()

    print("Facts about octopuses:")
    for chunk in chain.stream({"topic": "octopuses"}):
        print(chunk, end="", flush=True)
    print()


if __name__ == "__main__":
    demo_basic_chain()
    demo_structured_output()
    demo_streaming()
