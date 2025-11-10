
from fastapi import FastAPI
from .database import init
from contextlib import asynccontextmanager
from .routers import auth,todos, admin, users

from fastapi.middleware.cors import CORSMiddleware
@asynccontextmanager
async def lifespan(app: FastAPI):
    await init()
    yield


app = FastAPI(lifespan=lifespan)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router) 
app.include_router(todos.router)
app.include_router(admin.router)
app.include_router(users.router)




