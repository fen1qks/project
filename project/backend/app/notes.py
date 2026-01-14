from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import select

from app.database import SessionDep
from app.models import NoteModel, UserModel
from .schemas import NoteAddSchema, NoteUpdateSchema
from app.auth import get_current_user

router = APIRouter()

@router.post("/note")
async def add_note(
    data: NoteAddSchema,
    session: SessionDep,
    current_user: UserModel = Depends(get_current_user)
):
    note = NoteModel(
        title=data.title,
        description=data.description,
        date=data.date,
        owner_id=current_user.id
    )
    session.add(note)
    await session.commit()
    return {"ok": True}

@router.get("/note")
async def get_notes(
    session: SessionDep,
    current_user: UserModel = Depends(get_current_user)
):
    result = await session.execute(
        select(NoteModel).where(NoteModel.owner_id == current_user.id)
    )
    return result.scalars().all()

@router.put("/note/{note_id}")
async def update_note(
    note_id: int,
    data: NoteUpdateSchema,
    session: SessionDep,
    current_user: UserModel = Depends(get_current_user)
):
    result = await session.execute(
        select(NoteModel).where(NoteModel.id == note_id)
    )
    note = result.scalar_one_or_none()

    if not note or note.owner_id != current_user.id:
        raise HTTPException(status_code=403, detail="Forbidden")

    for field, value in data.dict(exclude_none=True).items():
        setattr(note, field, value)

    await session.commit()
    return {"ok": True}

@router.delete("/note/{note_id}")
async def delete_note(
    note_id: int,
    session: SessionDep,
    current_user: UserModel = Depends(get_current_user)
):
    result = await session.execute(
        select(NoteModel).where(NoteModel.id == note_id)
    )
    note = result.scalar_one_or_none()

    if not note or note.owner_id != current_user.id:
        raise HTTPException(status_code=403, detail="Forbidden")

    await session.delete(note)
    await session.commit()
    return {"ok": True}
