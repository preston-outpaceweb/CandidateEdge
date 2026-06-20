"""Domain models — the Python half of the cross-language types contract.

Pydantic v2 mirror of ``@candidate-edge/types`` (``packages/types/src/*.ts``).
The web tier owns the canonical Zod schemas + generated JSON Schema
(``packages/types/schema/*.json``); these models must agree on field names,
types, and — critically — the *required* set. ``tests/test_contract.py`` loads
those JSON Schemas and asserts this agreement, proving CE-01-04's "shared types
contract with web."

Field naming: the JSON contract is camelCase (``sourceId``, ``retrievedAt``).
We expose Pythonic snake_case attributes and bind them to the camelCase wire
names via aliases, so ``Fact.source_id`` is the citation gate's required field
while ``Fact(**json)`` and ``fact.model_dump(by_alias=True)`` round-trip the
exact JSON contract.
"""

from __future__ import annotations

from datetime import datetime
from typing import Literal

from pydantic import AwareDatetime, BaseModel, ConfigDict, Field
from pydantic.alias_generators import to_camel

# --- Domain enumerations (mirror enums.ts) ---------------------------------

SourceType = Literal["filing", "news", "company", "web", "estimate"]
FactStatus = Literal["grounded", "estimate", "unverified"]
ResearchSection = Literal[
    "snapshot",
    "financials",
    "products",
    "leadership",
    "news",
    "culture",
    "competitors",
]
WorkspaceMode = Literal["prepare", "attract", "both"]
ResearchRunStatus = Literal["queued", "running", "grounded", "partial", "failed"]
SectionStatus = Literal["pending", "reading", "done", "thin"]


class _ContractModel(BaseModel):
    """Base for every contract model.

    - ``alias_generator=to_camel`` maps snake_case fields to camelCase wire keys.
    - ``populate_by_name`` lets callers construct with either name.
    - ``extra="forbid"`` mirrors the schemas' ``additionalProperties: false``.
    """

    model_config = ConfigDict(
        alias_generator=to_camel,
        populate_by_name=True,
        extra="forbid",
    )


class Source(_ContractModel):
    """A retrieved source. Every :class:`Fact` binds to exactly one of these —
    the other half of the citation gate. Mirrors ``source.ts`` / ``Source.json``.

    Required: ``id``, ``workspace_id``, ``type``, ``url``, ``title``,
    ``retrieved_at``.
    """

    id: str = Field(description="UUID")
    workspace_id: str = Field(description="UUID")
    type: SourceType
    url: str = Field(description="URI")
    title: str = Field(min_length=1)
    publisher: str | None = Field(default=None, min_length=1)
    retrieved_at: AwareDatetime = Field(description="ISO-8601 timestamp source was fetched")
    trust: float | None = Field(default=None, ge=0, le=1)


class Fact(_ContractModel):
    """A grounded claim. Mirrors ``fact.ts`` / ``Fact.json``.

    THE CITATION GATE (data-model half): ``source_id`` is required and
    non-optional. There is no representable ``Fact`` without a bound source.
    Estimates and unverified claims still carry the source they were derived
    from — the difference is ``status``, not the absence of a citation.

    Required: ``id``, ``workspace_id``, ``section``, ``text``, ``status``,
    ``source_id``.
    """

    id: str = Field(description="UUID")
    workspace_id: str = Field(description="UUID")
    section: ResearchSection
    text: str = Field(min_length=1)
    status: FactStatus
    # Required. The citation gate — a fact cannot exist without a source.
    source_id: str = Field(description="UUID of the bound Source")
    confidence: float | None = Field(default=None, ge=0, le=1)
    as_of: datetime | None = Field(default=None, description="ISO-8601 'as of' date")


class Company(_ContractModel):
    """Canonical company resolved from the New Prep / New Role front door.
    Mirrors ``company.ts`` / ``Company.json``. Required: ``id``, ``name``."""

    id: str = Field(description="UUID")
    name: str = Field(min_length=1)
    ticker: str | None = Field(default=None, min_length=1)
    domain: str | None = Field(default=None, min_length=1)
    is_private: bool = False


class Workspace(_ContractModel):
    """One target company + role holding a single grounded research base.
    Mirrors ``workspace.ts`` / ``Workspace.json``.

    Required: ``id``, ``agency_id``, ``company_id``, ``role``, ``owner_user_id``,
    ``created_at``.
    """

    id: str = Field(description="UUID")
    agency_id: str = Field(description="UUID")
    company_id: str = Field(description="UUID")
    role: str = Field(min_length=1)
    owner_user_id: str = Field(description="UUID")
    mode: WorkspaceMode = "prepare"
    created_at: AwareDatetime


class SectionProgress(_ContractModel):
    """Per-section progress emitted over the streaming run screen (PRD §6.3)."""

    section: ResearchSection
    status: SectionStatus
    source_count: int = Field(default=0, ge=0)


class ResearchRun(_ContractModel):
    """A grounded research run orchestrated by Step Functions (OD-2).
    Mirrors ``research-run.ts`` / ``ResearchRun.json``.

    Required: ``id``, ``workspace_id``, ``status``.
    """

    id: str = Field(description="UUID")
    workspace_id: str = Field(description="UUID")
    status: ResearchRunStatus
    sections: list[SectionProgress] = Field(default_factory=list)
    source_count: int = Field(default=0, ge=0)
    started_at: AwareDatetime | None = None
    finished_at: AwareDatetime | None = None
