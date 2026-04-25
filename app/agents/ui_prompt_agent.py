from app.config import llm
from app.prompts.ui_prompt import UI_PROMPT
from app.utils.streaming import stream_step


def ui_prompt_agent(state):
    stream_step("UI Prompt Agent")

    prompt = f"""
    {UI_PROMPT}

    UX Plan:
    {state['ux_plan']}
    """

    response = llm.invoke(prompt)

    return {
        "ui_prompt": response.content
    }