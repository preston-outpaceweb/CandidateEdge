"""Runtime configuration for the research service.

Python mirror of ``@candidate-edge/config`` (``packages/config/src/env.ts``).
The keys, defaults, and secret set are kept in lockstep with the TypeScript
schema so the Python Lambdas and the Next.js app read the *same* environment
contract. One schema, validated at the edge of the process.

Secrets are referenced by name; in ``local`` they come from ``.env``, in deployed
stages they are injected from AWS Secrets Manager. Never log a secret in
plaintext — use :func:`redact` anywhere a config might reach logs/telemetry.
"""

from __future__ import annotations

from enum import Enum
from typing import Any

from pydantic import Field
from pydantic_settings import BaseSettings, SettingsConfigDict

REDACTED = "***redacted***"


class Stage(str, Enum):
    """Deployment stages. ``local`` is the developer machine; the rest map to
    AWS environments provisioned by ``infra/``. Mirrors ``STAGES`` in env.ts."""

    LOCAL = "local"
    DEV = "dev"
    STAGING = "staging"
    PROD = "prod"


class Settings(BaseSettings):
    """The runtime configuration schema (pydantic-settings).

    Mirrors the subset of ``envSchema`` the research service needs. Defaults are
    identical to the TypeScript source of truth so a fresh checkout boots without
    every secret present.
    """

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore",
        case_sensitive=True,
    )

    ce_stage: Stage = Field(default=Stage.LOCAL, alias="CE_STAGE")
    aws_region: str = Field(default="us-east-1", min_length=1, alias="AWS_REGION")

    # Research / grounding. Secrets are optional in `local`.
    serper_api_key: str | None = Field(default=None, alias="SERPER_API_KEY")
    sec_user_agent: str = Field(
        default="CandidateEdge Research support@candidateedge.example",
        min_length=1,
        alias="SEC_USER_AGENT",
    )
    bedrock_model_id: str = Field(
        default="anthropic.claude-3-5-sonnet-20241022-v2:0",
        min_length=1,
        alias="BEDROCK_MODEL_ID",
    )
    # Hard cost guardrails (PRD §6.4, §9).
    bedrock_max_tokens_per_run: int = Field(
        default=200_000, gt=0, alias="BEDROCK_MAX_TOKENS_PER_RUN"
    )
    serper_max_queries_per_run: int = Field(
        default=40, gt=0, alias="SERPER_MAX_QUERIES_PER_RUN"
    )

    @property
    def is_deployed(self) -> bool:
        """True for deployed (non-local) stages. Mirrors ``isDeployed``."""
        return self.ce_stage is not Stage.LOCAL


# Keys whose values must never be logged or serialized in plaintext.
# Mirrors ``SECRET_KEYS`` in env.ts (the service only carries SERPER_API_KEY;
# DATABASE_URL is owned by the app tier).
SECRET_FIELDS: tuple[str, ...] = ("serper_api_key",)


def redact(settings: Settings) -> dict[str, Any]:
    """Return a dict copy of ``settings`` safe to log — secret values masked.

    Use everywhere a config object might reach logs, telemetry, or error
    reports. Mirrors :func:`redact` in env.ts.
    """
    data = settings.model_dump()
    for key in SECRET_FIELDS:
        if data.get(key) is not None:
            data[key] = REDACTED
    return data


_settings: Settings | None = None


def get_settings() -> Settings:
    """Process-wide singleton. Validates the environment once, at first use."""
    global _settings
    if _settings is None:
        _settings = Settings()
    return _settings
