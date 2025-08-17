from fastapi import APIRouter, Depends, HTTPException, status, Form
from sqlmodel import Session, select
from ..database import get_session
from ..models import User, UserCreate, UserPublic, Token
from ..auth import hash_password, verify_password, create_access_token

router = APIRouter()

@router.post("/register", response_model=UserPublic, status_code=201)
def register(user_in: UserCreate, session: Session = Depends(get_session)):
    existing = session.exec(select(User).where(User.email == user_in.email)).first()
    if existing:
        raise HTTPException(status_code=400, detail="Email already registered")
    user = User(email=user_in.email, name=user_in.name, hashed_password=hash_password(user_in.password))
    session.add(user)
    session.commit()
    session.refresh(user)
    return UserPublic(id=user.id, email=user.email, name=user.name)

@router.post("/login", response_model=Token)
def login(
    username: str = Form(...),
    password: str = Form(...),
    session: Session = Depends(get_session),
):
    # OAuth2PasswordRequestForm aliases fields to username/password
    user = session.exec(select(User).where(User.email == username)).first()
    if not user or not verify_password(password, user.hashed_password):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Incorrect email or password")
    token = create_access_token(subject=user.email)
    return Token(access_token=token)
