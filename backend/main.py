
import os

import psycopg
from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, EmailStr, Field


# Load private settings from .env
load_dotenv()

DATABASE_URL = os.getenv("DATABASE_URL")

if not DATABASE_URL:
    raise RuntimeError("DATABASE_URL is missing from the .env file")


# Create FastAPI application
app = FastAPI(
    title="Sishir's Portfolio API"
)


# Allow the frontend to communicate with the backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://127.0.0.1:5500",
        "http://localhost:5500"
    ],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Contact form data structure
class ContactMessage(BaseModel):

    name: str = Field(min_length=1, max_length=100)

    email: EmailStr

    subject: str = Field(min_length=1, max_length=150)

    message: str = Field(min_length=1, max_length=5000)


# Receive and save contact messages
@app.post("/contact")
def receive_contact(contact: ContactMessage):

    try:

        with psycopg.connect(
            DATABASE_URL,
            sslmode="require"
        ) as connection:

            with connection.cursor() as cursor:

                cursor.execute(
                    """
                    INSERT INTO contact_messages
                    (name, email, subject, message)
                    VALUES (%s, %s, %s, %s)
                    """,
                    (
                        contact.name,
                        str(contact.email),
                        contact.subject,
                        contact.message
                    )
                )

        return {
            "success": True,
            "message": "Your message has been sent successfully!"
        }

    except psycopg.Error as error:

        print("DATABASE ERROR:", error)

        raise HTTPException(
            status_code=500,
            detail="Unable to save your message. Please try again later."
        )