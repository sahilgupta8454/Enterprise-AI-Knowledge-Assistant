from fastapi import APIRouter
from pydantic import BaseModel

router = APIRouter()


class ReportRequest(BaseModel):
    title: str
    summary: str
    sections: list


@router.post("/reports/generate")
async def generate_report(request: ReportRequest):
    return {"message": "Report generation stub", "title": request.title}
