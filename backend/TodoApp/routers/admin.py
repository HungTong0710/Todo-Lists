from fastapi import APIRouter, Depends, HTTPException
from ..models import TodoItem
from pydantic import BaseModel, Field
from beanie import PydanticObjectId
from beanie.operators import Set
from bson import ObjectId
from starlette import status
from .auth import get_current_user



router = APIRouter(
    prefix='/admin',
    tags=['admin']
)

class TodoRequest(BaseModel):
    title: str = Field(min_length=3)
    description: str = Field(min_length=3)
    priority: int =Field(gt=0, lt= 6)
    complete: bool = False


@router.get("/todo", status_code=status.HTTP_200_OK)
async def get_todos ( user: dict = Depends(get_current_user)):
    if user is None or user.get('user_role') != 'admin':
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Authentication Failed")
    todos = await TodoItem.find().to_list() 
    return todos

@router.get("/todo/{todo_id}", status_code=status.HTTP_200_OK)
async def read_by_id(todo_id: str, user: dict = Depends(get_current_user)):

    if user is None or user.get('user_role') != 'admin':
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Authentication Failed")
    
    if not ObjectId.is_valid(todo_id):
        raise HTTPException(status_code=400, detail="Invalid ID format")
    
    todo_item = await TodoItem.find_one(TodoItem.id == ObjectId(todo_id))
    
    if todo_item:
        return todo_item
    
    raise HTTPException(status_code=404, detail="Item not found")

@router.post("/todo/", status_code=status.HTTP_201_CREATED)
async def create_todo(todo: TodoRequest, user: dict = Depends(get_current_user)):
    if user is None or user.get('user_role') != 'admin':
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Authentication Failed")

    todo_item = TodoItem(**todo.model_dump(), owner=user["id"])
    await todo_item.insert()
    return todo_item


@router.put("/todo/{todo_id}", status_code=status.HTTP_204_NO_CONTENT)
async def update_todo(todo_id: str, todo: TodoRequest, user: dict = Depends(get_current_user)):
    if user is None or user.get('user_role') != 'admin':
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Authentication Failed")
    
    if not ObjectId.is_valid(todo_id):
        raise HTTPException(status_code=400, detail="Invalid ID format")
    
    updated_result = await TodoItem.find_one(
        TodoItem.id == PydanticObjectId(todo_id)
    ).update(Set(todo.model_dump()))

    if updated_result.modified_count == 1:
        updated_todo = await TodoItem.get(todo_id)
        return {"message": "Todo updated", "todo": updated_todo}

    raise HTTPException(status_code=404, detail="Item not found")

@router.delete("/todo/{todo_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_todo(todo_id: str, user: dict = Depends(get_current_user)):

    if user is None or user.get('user_role') != 'admin':
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Authentication Failed")
    

    if not ObjectId.is_valid(todo_id):
        raise HTTPException(status_code=400, detail="Invalid ID format")
    
    todo_item = await TodoItem.get(todo_id)
    
    if todo_item:
        await todo_item.delete() 
        return {"message": "Todo deleted"}
    
    raise HTTPException(status_code=404, detail="Item not found")