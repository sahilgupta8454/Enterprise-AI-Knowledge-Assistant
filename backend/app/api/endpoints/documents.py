from fastapi import APIRouter, UploadFile, File
import os
from app.core.config import settings

router = APIRouter()


@router.get("/documents")
async def list_documents():
    return {"documents": []}


@router.post("/documents/upload")
async def upload_document(file: UploadFile = File(...)):
    os.makedirs(settings.UPLOADS_DIR, exist_ok=True)
    file_path = os.path.join(settings.UPLOADS_DIR, file.filename)
    with open(file_path, "wb") as handle:
        handle.write(await file.read())
    return {"filename": file.filename, "path": file_path}
