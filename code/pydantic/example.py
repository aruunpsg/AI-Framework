"""
Pydantic Basics - a beginner-friendly walkthrough.

Pydantic lets you describe the shape of your data with regular Python
type hints. At runtime it validates inputs against that shape and gives
you helpful errors when something does not match.

Run:
    pip install "pydantic[email]"
    python example.py
"""

from datetime import date
from typing import List, Optional

from pydantic import BaseModel, EmailStr, Field, ValidationError, field_validator


# ---------------------------------------------------------------------------
# 1. Defining a model
# ---------------------------------------------------------------------------
class Address(BaseModel):
    street: str
    city: str
    country: str = "India"  # default value


class User(BaseModel):
    """A simple user model with validation."""

    id: int
    name: str = Field(min_length=1, max_length=80)
    email: EmailStr
    age: Optional[int] = Field(default=None, ge=0, le=120)
    signup_date: date = Field(default_factory=date.today)
    tags: List[str] = []
    address: Optional[Address] = None

    # custom validator - runs after type coercion
    @field_validator("name")
    @classmethod
    def name_must_be_titlecase(cls, v: str) -> str:
        return v.strip().title()


# ---------------------------------------------------------------------------
# 2. Creating an instance (validation happens here)
# ---------------------------------------------------------------------------
def demo_create():
    print("\n--- Creating a valid user ---")
    user = User(
        id=1,
        name="ada lovelace",                # will be title-cased by validator
        email="ada@example.com",
        age="36",                            # str -> int coercion is automatic
        tags=["mathematician", "writer"],
        address={"street": "1 Analytical St", "city": "London", "country": "UK"},
    )
    print(user)
    print("name was normalised to:", user.name)


# ---------------------------------------------------------------------------
# 3. Catching validation errors
# ---------------------------------------------------------------------------
def demo_validation_errors():
    print("\n--- Triggering validation errors ---")
    try:
        User(
            id="not-an-int",
            name="",                # too short
            email="not-an-email",
            age=-5,                 # below minimum
        )
    except ValidationError as exc:
        for err in exc.errors():
            print(f"  - {'.'.join(str(p) for p in err['loc'])}: {err['msg']}")


# ---------------------------------------------------------------------------
# 4. Serialisation
# ---------------------------------------------------------------------------
def demo_serialisation():
    print("\n--- Serialising to dict / JSON ---")
    user = User(id=2, name="grace hopper", email="grace@example.com", age=85)
    print("dict :", user.model_dump())
    print("JSON :", user.model_dump_json(indent=2))


# ---------------------------------------------------------------------------
# 5. JSON Schema (handy for APIs and LLM structured output)
# ---------------------------------------------------------------------------
def demo_json_schema():
    print("\n--- Auto-generated JSON Schema ---")
    schema = User.model_json_schema()
    print("title           :", schema.get("title"))
    print("required fields :", schema.get("required"))


if __name__ == "__main__":
    demo_create()
    demo_validation_errors()
    demo_serialisation()
    demo_json_schema()
