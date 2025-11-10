from fastapi import APIRouter, Depends, HTTPException
from ..models import TodoItem, Users
from pydantic import BaseModel, Field
from typing import List
from beanie import PydanticObjectId
from beanie.operators import Set
from bson import ObjectId
from starlette import status
from .auth import get_current_user
from passlib.context import CryptContext


router = APIRouter(
    prefix='/user',
    tags=['user']
)

bcrypt_context = CryptContext(schemes=["bcrypt"], deprecated="auto")


class UserVerification(BaseModel):
    password: str
    new_password: str = Field(min_length=6)


class TodoRequest(BaseModel):
    title: str = Field(min_length=3)
    description: str = Field(min_length=3)
    priority: int =Field(gt=0, lt= 6)
    complete: bool = False



@router.get('/', status_code=status.HTTP_200_OK)
async def get_user ( user: dict = Depends(get_current_user)):
    if user is None:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Authentication Failed")
    user_finded = await Users.find_one(Users.id == user["id"])
    return user_finded

@router.put("/password", status_code=status.HTTP_204_NO_CONTENT)
async def update_password(user_vertification: UserVerification, user: dict = Depends(get_current_user)):
    if user is None:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Authentication Failed")
    user_finded = await Users.find_one(Users.id == user["id"])
    if not bcrypt_context.verify(user_vertification.password, user_finded.hashed_password):
        raise HTTPException(status_code=401,detail="Error on password change")
    user_finded.hashed_password = bcrypt_context.hash(user_vertification.new_password)
    await user_finded.save()
    return {"message": "Password updated successfully"}
