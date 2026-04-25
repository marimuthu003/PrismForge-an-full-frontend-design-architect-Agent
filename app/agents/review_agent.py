from app.config import llm
from app.prompts.review import REVIEW_PROMPT


def review_agent(state):
    print("Running Step: Review Agent")

    prompt = f"""
    {REVIEW_PROMPT}

    Frontend Code:
    {state.get("frontend_code", "")}

    At the end of your response,
    write exactly one:

    STATUS: approved

    OR

    STATUS: needs_fix
    """

    response = llm.invoke(prompt)
    content = response.content

    if "STATUS: approved" in content:
        status = "approved"
        retry_count = state.get("retry_count", 0)
    else:
        status = "needs_fix"
        retry_count = state.get("retry_count", 0) + 1

    return {
        "review_feedback": content,
        "review_status": status,
        "retry_count": retry_count
    }