from beanie import Document, PydanticObjectId



class Users(Document):
    email: str
    username: str
    first_name: str
    last_name: str
    hashed_password: str
    is_active: bool = True
    role: str
    class Settings:
        name = "Users"

class TodoItem(Document):
    title: str
    description: str
    priority: int
    complete: bool = False
    owner: PydanticObjectId
    class Settings:
        name = "Todos" 