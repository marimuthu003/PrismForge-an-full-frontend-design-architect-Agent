# app/api/routes/generate.py

from fastapi import APIRouter
from app.schemas import PromptRequest
from app.graph.workflow import workflow
from app.utils.supabase_client import supabase


router = APIRouter(
    prefix="/generate",
    tags=["Generate"]
)


@router.post("/")
def generate_ui(data: PromptRequest):
    """
    Run full multi-agent workflow
    and save result to Supabase
    """

    result = workflow.invoke({
        "user_prompt": data.prompt,

        "requirements": "",
        "ux_plan": "",
        "ui_prompt": "",
        "generated_ui_image": "",
        "frontend_code": "",

        "review_feedback": "",
        "review_status": "",

        "retry_count": 0,
        "max_retries": 2
    })

    supabase.table("projects").insert({
        "user_id": data.user_id,

        "user_prompt": result.get("user_prompt"),
        "requirements": result.get("requirements"),
        "ux_plan": result.get("ux_plan"),
        "ui_prompt": result.get("ui_prompt"),
        "generated_ui_image": result.get("generated_ui_image"),
        "frontend_code": result.get("frontend_code"),

        "review_feedback": result.get("review_feedback"),
        "review_status": result.get("review_status")
    }).execute()

    return {
        "status": "success",
        "message": "Project generated successfully",
        "data": result
    }