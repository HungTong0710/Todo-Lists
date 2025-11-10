from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel, Field
from typing import List
from beanie.operators import Set
from bson import ObjectId
from starlette import status
from .auth import get_current_user
from ..models import TodoItem

router = APIRouter(
    prefix="/todos",
    tags=["todos"]
)

# Định nghĩa mô hình Pydantic cho đầu vào và đầu ra
class TodoRequest(BaseModel):
    title: str = Field(min_length=3)
    description: str = Field(min_length=3)
    priority: int =Field(gt=0, lt= 6)
    complete: bool = False
    # owner: PydanticObjectId


### Endpoint tạo mới TodoItem ###
@router.post("/todo/", status_code=status.HTTP_201_CREATED)
async def create_todo(todo: TodoRequest, user: dict = Depends(get_current_user) ):
    if user is None:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="User not authenticated")
    
    todo_item = TodoItem(**todo.model_dump(), owner=user["id"]) 
    await todo_item.insert()  # Thêm TodoItem vào MongoDB
    return todo_item

# Endpoint lấy tất cả TodoItems
@router.get("/todo/", response_model=List[TodoItem], status_code=status.HTTP_200_OK)
async def get_todos ( user: dict = Depends(get_current_user)):
    if user is None:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="User not authenticated")
    todos = await TodoItem.find(TodoItem.owner == user["id"]).to_list() 
    return todos

@router.get("/todo/{todo_id}", status_code=status.HTTP_200_OK)
async def read_by_id(todo_id: str, user: dict = Depends(get_current_user)):
    if user is None:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="User not authenticated")
    if not ObjectId.is_valid(todo_id):
        raise HTTPException(status_code=400, detail="Invalid ID format")
    todo_item = await TodoItem.find_one(TodoItem.id == ObjectId(todo_id), TodoItem.owner == user["id"])
    if todo_item is not None:
      return todo_item
    raise HTTPException(status_code=404, detail='Item not found')

# Endpoint cập nhật TodoItem
@router.put("/todo/{todo_id}", status_code=status.HTTP_204_NO_CONTENT)
async def update_todo(todo_id: str, todo: TodoRequest, user: dict = Depends(get_current_user)):
    if user is None:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="User not authenticated")
    if not ObjectId.is_valid(todo_id):
        raise HTTPException(status_code=400, detail="Invalid ID format")
    
    updated_result = await TodoItem.find_one(TodoItem.id == ObjectId(todo_id), TodoItem.owner == user["id"]).update( Set( todo.model_dump()))

    if updated_result.modified_count == 1:
        # Lấy lại dữ liệu sau update nếu cần trả về
        updated_todo = await TodoItem.get(todo_id)
        return {"message": "Todo updated", "todo": updated_todo}

    raise HTTPException(status_code=404, detail="Item not found")

# Endpoint xóa TodoItem
@router.delete("/todo/{todo_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_todo(todo_id: str, user: dict = Depends(get_current_user)):
    if user is None:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="User not authenticated")
    if not ObjectId.is_valid(todo_id):
        raise HTTPException(status_code=400, detail="Invalid ID format")
    
    todo_item = await TodoItem.find_one(TodoItem.id == ObjectId(todo_id), TodoItem.owner == user["id"])
    
    if todo_item:
        await todo_item.delete()  # Xóa TodoItem khỏi MongoDB
        return {"message": "Todo deleted"}
    raise HTTPException(status_code=404, detail="Item not found")