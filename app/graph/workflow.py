from langgraph.graph import StateGraph, END

from app.state import AgentState

from app.agents.requirement_agent import requirement_agent
from app.agents.ux_agent import ux_agent
from app.agents.ui_prompt_agent import ui_prompt_agent
from app.agents.code_agent import code_agent
from app.agents.review_agent import review_agent
from app.agents.orchestrator import route_next_step


def build_workflow():
    """
    Optimized Workflow:
    - Generates UI Design Specs (UI Prompt)
    - Skips physical image generation
    - Generates Code based on Design Specs
    """

    # Create graph using shared state
    workflow = StateGraph(AgentState)

    # --------------------------------
    # Add Agent Nodes
    # --------------------------------

    workflow.add_node("requirement", requirement_agent)
    workflow.add_node("ux", ux_agent)
    workflow.add_node("ui_prompt", ui_prompt_agent) # Keep this for design specs
    workflow.add_node("code", code_agent)
    workflow.add_node("review", review_agent)

    # --------------------------------
    # Start Point
    # --------------------------------

    workflow.set_entry_point("requirement")

    # --------------------------------
    # Main Sequential Flow
    # --------------------------------

    workflow.add_edge("requirement", "ux")
    workflow.add_edge("ux", "ui_prompt")
    workflow.add_edge("ui_prompt", "code") # Go directly to code with design specs
    workflow.add_edge("code", "review")

    # --------------------------------
    # Review Loop
    # --------------------------------

    workflow.add_conditional_edges(
        "review",
        route_next_step,
        {
            "code": "code",
            "end": END,
        }
    )

    return workflow.compile()


# Build once at module level
workflow = build_workflow()