from fastapi import APIRouter
from pydantic import BaseModel

router = APIRouter()


class SQLRequest(BaseModel):
    sql: str


@router.get("/database/schema")
async def schema():
    return {"schema": []}


@router.post("/database/query")
async def query_database(request: SQLRequest):
    return {"columns": [], "data": [], "sql": request.sql}
