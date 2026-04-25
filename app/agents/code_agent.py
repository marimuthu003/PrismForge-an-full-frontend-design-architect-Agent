from app.config import llm
from app.prompts.code import CODE_PROMPT
from app.utils.code_parser import extract_code_block
from app.utils.streaming import stream_step


def code_agent(state):
    stream_step("Code Agent")

    # Check if this is a retry with review feedback
    review_feedback = state.get("review_feedback", "")
    existing_code = state.get("frontend_code", "")

    if review_feedback and existing_code:
        # Retry mode: fix the code based on review feedback
        prompt = f"""
        {CODE_PROMPT}

        Requirements:
        {state['requirements']}

        UX Plan:
        {state['ux_plan']}

        Here is the PREVIOUS code that was reviewed and needs improvements:

        {existing_code}

        Here is the reviewer's feedback - fix ALL these issues:

        {review_feedback}

        Generate the COMPLETE improved HTML file. Do not explain, return code only.
        """
    else:
        # First generation
        prompt = f"""
        {CODE_PROMPT}

        Requirements:
        {state['requirements']}

        UX Plan:
        {state['ux_plan']}

        UI Design Direction:
        {state['ui_prompt']}
        """

    response = llm.invoke(prompt)

    raw_code = response.content
    clean_code = extract_code_block(raw_code)

    return {
        "frontend_code": clean_code
    }