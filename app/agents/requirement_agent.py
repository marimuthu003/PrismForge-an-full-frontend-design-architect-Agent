from app.config import llm
from app.prompts.requirement import REQUIREMENT_PROMPT
from app.utils.streaming import stream_step


def requirement_agent(state):
    stream_step("Requirement Agent")

    prompt = f"""
    {REQUIREMENT_PROMPT}

    User Request:
    {state['user_prompt']}
    """

    response = llm.invoke(prompt)

    return {
        "requirements": response.content
    }