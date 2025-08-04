from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List
from sqlalchemy import create_engine, Column, Integer, String, ForeignKey, DateTime
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker, relationship
from datetime import datetime

app = FastAPI()

# Allow CORS from any origin for development
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Database setup
DATABASE_URL = "sqlite:///./healthlink.db"
engine = create_engine(DATABASE_URL, connect_args={"check_same_thread": False})
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

# Models
class Patient(Base):
    __tablename__ = 'patients'
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String)
    age = Column(Integer)
    gender = Column(String)
    referrals = relationship("Referral", back_populates="patient")

class Doctor(Base):
    __tablename__ = 'doctors'
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String)
    specialty = Column(String)
    referrals = relationship("Referral", back_populates="doctor")

class Referral(Base):
    __tablename__ = 'referrals'
    id = Column(Integer, primary_key=True, index=True)
    patient_id = Column(Integer, ForeignKey("patients.id"))
    doctor_id = Column(Integer, ForeignKey("doctors.id"))
    status = Column(String, default="Pending")
    date_created = Column(DateTime, default=datetime.utcnow)
    patient = relationship("Patient", back_populates="referrals")
    doctor = relationship("Doctor", back_populates="referrals")

Base.metadata.create_all(bind=engine)

# Schemas
class PatientCreate(BaseModel):
    name: str
    age: int
    gender: str

class DoctorCreate(BaseModel):
    name: str
    specialty: str

class ReferralCreate(BaseModel):
    patient_id: int
    doctor_id: int

class ReferralOut(BaseModel):
    id: int
    patient_id: int
    doctor_id: int
    status: str
    date_created: datetime

    class Config:
        orm_mode = True

# Dependency
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# Endpoints
@app.post("/patients/")
def create_patient(patient: PatientCreate):
    db = next(get_db())
    new_patient = Patient(**patient.dict())
    db.add(new_patient)
    db.commit()
    db.refresh(new_patient)
    return {"id": new_patient.id}

@app.post("/doctors/")
def create_doctor(doctor: DoctorCreate):
    db = next(get_db())
    new_doctor = Doctor(**doctor.dict())
    db.add(new_doctor)
    db.commit()
    db.refresh(new_doctor)
    return {"id": new_doctor.id}

@app.post("/referrals/")
def create_referral(ref: ReferralCreate):
    db = next(get_db())
    new_ref = Referral(**ref.dict())
    db.add(new_ref)
    db.commit()
    db.refresh(new_ref)
    return {"id": new_ref.id}

@app.get("/referrals/", response_model=List[ReferralOut])
def list_referrals():
    db = next(get_db())
    return db.query(Referral).all()

@app.get("/referrals/{referral_id}", response_model=ReferralOut)
def get_referral(referral_id: int):
    db = next(get_db())
    ref = db.query(Referral).filter(Referral.id == referral_id).first()
    if not ref:
        raise HTTPException(status_code=404, detail="Referral not found")
    return ref