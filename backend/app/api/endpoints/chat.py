from fastapi import APIRouter
from pydantic import BaseModel

router = APIRouter()


class ChatRequest(BaseModel):
    message: str
    mode: str = "all_in_one"
    session_id: str = "default"


@router.post("/chat")
async def chat(request: ChatRequest):
    return {
        "answer": f"Received: {request.message}",
        "tool_steps": [],
        "citations": [],
        "chart_data": None,
        "sql_info": None,
    }
