def route_next_step(state):
    """
    Smart routing logic for LangGraph
    """

    # 1. Handle Review Loop/Exit first
    review_status = state.get("review_status")
    if review_status == "needs_fix":
        if state.get("retry_count", 0) >= state.get("max_retries", 2):
            return "end"
        return "code"

    if review_status == "approved":
        return "end"

    # 2. Sequential flow
    if not state.get("requirements"):
        return "requirement"

    if not state.get("ux_plan"):
        return "ux"

    if not state.get("ui_prompt"):
        return "ui_prompt"

    if not state.get("frontend_code"):
        return "code"

    if not state.get("review_feedback"):
        return "review"

    # Safety fallback
    return "review"