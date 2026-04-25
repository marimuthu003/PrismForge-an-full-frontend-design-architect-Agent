# app/api/routes/projects.py

from fastapi import APIRouter, Query
from app.utils.supabase_client import supabase


router = APIRouter(
    prefix="/projects",
    tags=["Projects"]
)


@router.get("/")
def get_projects(user_id: str = Query(...)):
    """
    Fetch only logged-in user's projects
    """

    response = (
        supabase
        .table("projects")
        .select("*")
        .eq("user_id", user_id)
        .order("created_at", desc=True)
        .execute()
    )

    return {
        "status": "success",
        "total_projects": len(response.data),
        "projects": response.data
    }