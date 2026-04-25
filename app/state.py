from typing import TypedDict

class AgentState(TypedDict):
    user_prompt:str
    requirements:str
    ux_plan:str
    ui_prompt:str
    generated_ui_image:str
    frontend_code:str
    review_feedback:str
    review_status:str
    retry_count: int
    max_retries: int
    