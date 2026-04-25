from app.config import llm
from app.prompts.ux import UX_PROMPT
from app.utils.streaming import stream_step


def ux_agent(state):
    stream_step("UX Agent")

    prompt = f"""
    {UX_PROMPT}

    Requirements:
    {state['requirements']}
    """

    response = llm.invoke(prompt)

    return {
        "ux_plan": response.content
    }