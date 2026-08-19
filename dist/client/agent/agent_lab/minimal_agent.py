"""A deterministic Agent loop with explicit tools, policy, state, and stops.

The module deliberately uses no network calls or model SDKs. A scripted model
and in-memory tools make the control loop observable and testable in lessons.
"""

from __future__ import annotations

from dataclasses import dataclass, field
from typing import Callable, Iterable, Mapping


@dataclass(frozen=True)
class Decision:
    """A model decision that is safe to inspect before execution."""

    kind: str
    tool_name: str | None = None
    arguments: dict[str, object] = field(default_factory=dict)
    reason: str = ""

    @classmethod
    def tool(
        cls,
        tool_name: str,
        arguments: Mapping[str, object] | None = None,
        reason: str = "",
    ) -> "Decision":
        return cls(
            kind="tool",
            tool_name=tool_name,
            arguments=dict(arguments or {}),
            reason=reason,
        )

    @classmethod
    def stop(cls, reason: str = "") -> "Decision":
        return cls(kind="stop", reason=reason)

    @classmethod
    def confirm(cls, reason: str = "") -> "Decision":
        return cls(kind="confirm", reason=reason)


@dataclass(frozen=True)
class ToolResult:
    """Structured observation returned by a tool invocation."""

    ok: bool
    output: str = ""
    changed: bool = False
    goal_met: bool = False
    progress_key: str | None = None
    error_kind: str | None = None

    @classmethod
    def success(
        cls,
        output: str = "",
        *,
        changed: bool = False,
        goal_met: bool = False,
        progress_key: str | None = None,
    ) -> "ToolResult":
        return cls(
            ok=True,
            output=output,
            changed=changed,
            goal_met=goal_met,
            progress_key=progress_key,
        )

    @classmethod
    def failure(
        cls,
        error_kind: str,
        output: str = "",
        *,
        progress_key: str | None = None,
    ) -> "ToolResult":
        return cls(
            ok=False,
            output=output,
            progress_key=progress_key,
            error_kind=error_kind,
        )


@dataclass(frozen=True)
class Observation:
    """One decision plus the environment result it produced."""

    step: int
    decision: Decision
    result: ToolResult


@dataclass
class AgentState:
    """State exposed to the model and returned for verification."""

    goal: str
    observations: list[Observation] = field(default_factory=list)
    status: str = "running"
    stop_reason: str | None = None
    step: int = 0


@dataclass(frozen=True)
class PermissionPolicy:
    """Allow, confirm, or deny named tools before they execute."""

    allowed: frozenset[str] = frozenset()
    confirm: frozenset[str] = frozenset()
    denied: frozenset[str] = frozenset()

    def check(self, tool_name: str) -> str:
        if tool_name in self.denied:
            return "deny"
        if tool_name in self.confirm:
            return "confirm"
        if "*" in self.allowed or tool_name in self.allowed:
            return "allow"
        return "deny"


class InMemoryTool:
    """A deterministic fake tool with an observable call counter."""

    def __init__(
        self,
        provider: ToolResult | Callable[..., ToolResult],
    ) -> None:
        self.provider = provider
        self.calls = 0
        self.call_args: list[dict[str, object]] = []

    def __call__(self, **arguments: object) -> ToolResult:
        self.calls += 1
        self.call_args.append(dict(arguments))
        result = (
            self.provider(**arguments)
            if callable(self.provider)
            else self.provider
        )
        if not isinstance(result, ToolResult):
            raise TypeError("tool provider must return ToolResult")
        return result


class ToolRegistry:
    """Registry that validates policy and normalizes handler failures."""

    def __init__(self) -> None:
        self._tools: dict[str, Callable[..., ToolResult]] = {}

    def register(self, name: str, handler: Callable[..., ToolResult]) -> None:
        if not name or not callable(handler):
            raise ValueError("a tool needs a non-empty name and callable handler")
        self._tools[name] = handler

    def invoke(
        self,
        name: str,
        arguments: Mapping[str, object],
        policy: PermissionPolicy,
    ) -> ToolResult:
        permission = policy.check(name)
        if permission == "deny":
            return ToolResult.failure(
                "permission_denied", f"tool '{name}' is not allowed"
            )
        if permission == "confirm":
            return ToolResult.failure(
                "confirmation_required", f"tool '{name}' needs confirmation"
            )
        handler = self._tools.get(name)
        if handler is None:
            return ToolResult.failure("tool_not_found", f"unknown tool '{name}'")
        try:
            return handler(**dict(arguments))
        except ValueError as exc:
            return ToolResult.failure("invalid_args", str(exc))
        except PermissionError as exc:
            return ToolResult.failure("permission_denied", str(exc))
        except Exception as exc:  # noqa: BLE001 - normalize fake tool failures
            return ToolResult.failure("execution_error", str(exc))


class ScriptedModel:
    """A deterministic model adapter that returns decisions in sequence."""

    def __init__(self, decisions: Iterable[Decision]) -> None:
        self._decisions = list(decisions)
        self.calls = 0

    def decide(self, state: AgentState) -> Decision:
        del state
        if not self._decisions:
            self.calls += 1
            return Decision.stop("no scripted decision")
        index = min(self.calls, len(self._decisions) - 1)
        self.calls += 1
        return self._decisions[index]


class AgentRunner:
    """Run a model/tool loop with explicit policy and stop conditions."""

    def __init__(
        self,
        model: ScriptedModel,
        tools: ToolRegistry,
        policy: PermissionPolicy | None = None,
        *,
        max_steps: int = 10,
        repeat_limit: int = 2,
    ) -> None:
        if max_steps < 1:
            raise ValueError("max_steps must be positive")
        if repeat_limit < 1:
            raise ValueError("repeat_limit must be positive")
        self.model = model
        self.tools = tools
        self.policy = policy or PermissionPolicy(allowed=frozenset({"*"}))
        self.max_steps = max_steps
        self.repeat_limit = repeat_limit

    def run(self, goal: str) -> AgentState:
        state = AgentState(goal=goal)
        repeated: dict[str, int] = {}

        for step in range(1, self.max_steps + 1):
            state.step = step
            decision = self.model.decide(state)

            if decision.kind == "confirm":
                return self._finish(state, "needs_manual", "manual_confirmation")
            if decision.kind == "stop":
                return self._finish(
                    state, "failed", "model_stop_without_evidence"
                )
            if decision.kind != "tool" or not decision.tool_name:
                return self._finish(state, "failed", "invalid_decision")

            permission = self.policy.check(decision.tool_name)
            if permission == "confirm":
                return self._finish(state, "needs_manual", "manual_confirmation")
            if permission == "deny":
                result = ToolResult.failure(
                    "permission_denied",
                    f"tool '{decision.tool_name}' is not allowed",
                )
                state.observations.append(Observation(step, decision, result))
                return self._finish(state, "failed", "permission_denied")

            result = self.tools.invoke(
                decision.tool_name, decision.arguments, self.policy
            )
            state.observations.append(Observation(step, decision, result))

            if result.goal_met:
                return self._finish(state, "succeeded", "goal_met")

            if result.progress_key:
                if result.changed:
                    repeated[result.progress_key] = 0
                else:
                    repeated[result.progress_key] = (
                        repeated.get(result.progress_key, 0) + 1
                    )
                    if repeated[result.progress_key] >= self.repeat_limit:
                        return self._finish(state, "failed", "no_progress")

        return self._finish(state, "failed", "step_limit")

    @staticmethod
    def _finish(state: AgentState, status: str, reason: str) -> AgentState:
        state.status = status
        state.stop_reason = reason
        return state
