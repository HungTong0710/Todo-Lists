from beanie import init_beanie
from motor.motor_asyncio import AsyncIOMotorClient
from .models import TodoItem, Users # Import mô hình TodoItem
from pymongo import MongoClient

# MONGO_URI = "mongodb://useradmin:password@mongodb:27017"
# client = AsyncIOMotorClient(MONGO_URI)
# client = MongoClient('mongodb://admin:password@mongodb')
MONGO_URI = "mongodb://root:example@mongo:27017"
client = AsyncIOMotorClient(MONGO_URI)

db = client["todo_app"]


async def init():
    await init_beanie(db, document_models=[Users,TodoItem])
