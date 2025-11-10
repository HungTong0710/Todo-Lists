from datetime import datetime, timedelta, timezone
from typing import Optional
from bson import ObjectId
from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel, EmailStr, Field, field_validator, validator
from ..models import Users
from passlib.context import CryptContext
from starlette import status
from fastapi.security import OAuth2PasswordRequestForm, OAuth2PasswordBearer
from jose import JWTError, jwt
router = APIRouter(
    prefix='/auth',
    tags=['auth']
)

SECRET_KEY = "hungbadaonhatthegioi"
ALGORITHM = "HS256"

bcrypt_context = CryptContext(schemes=["bcrypt"], deprecated="auto")
oauth2_bearer = OAuth2PasswordBearer(tokenUrl='auth/token')


class CreateUserRequest(BaseModel):
    email: EmailStr = Field(..., description="Địa chỉ email hợp lệ")
    username: str = Field(..., min_length=3, max_length=30, description="Tên đăng nhập")
    first_name: str = Field(..., min_length=1, description="Họ người dùng")
    last_name: str = Field(..., min_length=1, description="Tên người dùng")
    role: str = Field(..., description="Vai trò người dùng (user/admin, etc.)")
    phone_number: Optional[str] = Field(
    None,
    pattern=r'^\+?\d{9,15}$',
    description="Số điện thoại (hợp lệ, gồm 9-15 chữ số)")
    password: str = Field(..., min_length=6, description="Mật khẩu ít nhất 6 ký tự")
    @field_validator("username")
    @classmethod
    def validate_username(cls, v):
        if " " in v:
            raise ValueError("Username must not contain spaces")
        return v

class Token(BaseModel):
    access_token: str
    token_type: str



### Endpoint ###

@router.post("/", status_code=status.HTTP_201_CREATED)
async def create_user(create_user_request: CreateUserRequest):

    create_user_model = Users(
        email = create_user_request.email,
        username = create_user_request.username,
        first_name = create_user_request.first_name,
        last_name = create_user_request.last_name,
        hashed_password = bcrypt_context.hash(create_user_request.password),
        role = create_user_request.role,
        phone_number=create_user_request.phone_number,
        is_active = True
    )

    await create_user_model.insert()

    return create_user_model

async def authenticate_user(username: str, password: str):
    user = await Users.find_one(Users.username == username)
    if not user:
        return False

    if not bcrypt_context.verify(password, user.hashed_password):
        return False
    
    return user

def create_access_token(username: str, user_id: ObjectId,role: str, expires_delta: timedelta):
    to_encode = {
        "sub": username,
        "id": str(user_id),
        "role": role
    }
    expires = datetime.now(timezone.utc) + expires_delta
    to_encode.update({"exp": expires})

    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
    return encoded_jwt

async def get_current_user(token: str = Depends(oauth2_bearer)):
      credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Could not validate credentials",
        headers={"WWW-Authenticate": "Bearer"},
    )
      try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        username: str = payload.get("sub")
        user_id: str = payload.get("id")
        user_role: str = payload.get('role')
        user_id = ObjectId(user_id)  # ID được lưu dưới dạng chuỗi
        if username is None or user_id is None:
            raise credentials_exception
        return {"username": username, "id": user_id, "user_role": user_role}
      except JWTError:
        raise credentials_exception
    
# API endpoint để đăng nhập và lấy token (hoặc thông tin người dùng)
@router.post("/token",response_model=Token)
async def login_for_access_token(form_data: OAuth2PasswordRequestForm = Depends()):
    user = await authenticate_user(form_data.username, form_data.password)

    if not user:
        raise HTTPException(status_code=401, detail="Invalid credentials")
    token = create_access_token(username=user.username, user_id=user.id,role = user.role, expires_delta=timedelta(minutes=30))
    
    return {"access_token": token, "token_type": "bearer"}