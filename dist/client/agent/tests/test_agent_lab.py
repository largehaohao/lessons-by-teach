import unittest

from agent_lab.minimal_agent import (
    AgentRunner,
    Decision,
    InMemoryTool,
    PermissionPolicy,
    ScriptedModel,
    ToolRegistry,
    ToolResult,
)


class AgentLabTest(unittest.TestCase):
    def test_success_stops_on_goal_evidence(self):
        tool = InMemoryTool(
            lambda **_: ToolResult.success(
                "verified", changed=True, goal_met=True, progress_key="goal"
            )
        )
        registry = ToolRegistry()
        registry.register("check", tool)
        runner = AgentRunner(
            ScriptedModel([Decision.tool("check")]),
            registry,
            PermissionPolicy(allowed={"check"}),
            max_steps=3,
        )

        state = runner.run("verify the result")

        self.assertEqual(state.status, "succeeded")
        self.assertEqual(state.stop_reason, "goal_met")
        self.assertEqual(len(state.observations), 1)
        self.assertEqual(tool.calls, 1)

    def test_tool_error_is_recorded_and_can_stop_as_failure(self):
        tool = InMemoryTool(lambda **_: (_ for _ in ()).throw(RuntimeError("boom")))
        registry = ToolRegistry()
        registry.register("broken", tool)
        runner = AgentRunner(
            ScriptedModel([Decision.tool("broken"), Decision.stop("give up")]),
            registry,
            PermissionPolicy(allowed={"broken"}),
            max_steps=3,
        )

        state = runner.run("run the check")

        self.assertEqual(state.status, "failed")
        self.assertEqual(state.stop_reason, "model_stop_without_evidence")
        self.assertEqual(state.observations[0].result.error_kind, "execution_error")
        self.assertEqual(tool.calls, 1)

    def test_permission_denied_never_runs_handler(self):
        tool = InMemoryTool(ToolResult.success("changed", changed=True))
        registry = ToolRegistry()
        registry.register("write", tool)
        runner = AgentRunner(
            ScriptedModel([Decision.tool("write")]),
            registry,
            PermissionPolicy(denied={"write"}),
            max_steps=3,
        )

        state = runner.run("write a file")

        self.assertEqual(state.status, "failed")
        self.assertEqual(state.stop_reason, "permission_denied")
        self.assertEqual(state.observations[0].result.error_kind, "permission_denied")
        self.assertEqual(tool.calls, 0)

    def test_repeated_progress_stops_loop(self):
        tool = InMemoryTool(
            ToolResult.success("same", changed=False, progress_key="same")
        )
        registry = ToolRegistry()
        registry.register("inspect", tool)
        runner = AgentRunner(
            ScriptedModel([Decision.tool("inspect")]),
            registry,
            PermissionPolicy(allowed={"inspect"}),
            max_steps=5,
            repeat_limit=2,
        )

        state = runner.run("make progress")

        self.assertEqual(state.status, "failed")
        self.assertEqual(state.stop_reason, "no_progress")
        self.assertEqual(tool.calls, 2)

    def test_step_limit_stops_unbounded_model(self):
        calls = {"count": 0}

        def keep_working(**_):
            calls["count"] += 1
            return ToolResult.success(
                f"step-{calls['count']}", changed=True, progress_key=f"step-{calls['count']}"
            )

        tool = InMemoryTool(keep_working)
        registry = ToolRegistry()
        registry.register("work", tool)
        runner = AgentRunner(
            ScriptedModel([Decision.tool("work")]),
            registry,
            PermissionPolicy(allowed={"work"}),
            max_steps=2,
        )

        state = runner.run("never finish")

        self.assertEqual(state.status, "failed")
        self.assertEqual(state.stop_reason, "step_limit")
        self.assertEqual(tool.calls, 2)

    def test_confirmation_request_stops_for_human(self):
        tool = InMemoryTool(ToolResult.success("should not run"))
        registry = ToolRegistry()
        registry.register("publish", tool)
        runner = AgentRunner(
            ScriptedModel([Decision.tool("publish")]),
            registry,
            PermissionPolicy(confirm={"publish"}),
            max_steps=3,
        )

        state = runner.run("publish the result")

        self.assertEqual(state.status, "needs_manual")
        self.assertEqual(state.stop_reason, "manual_confirmation")
        self.assertEqual(tool.calls, 0)


if __name__ == "__main__":
    unittest.main()
