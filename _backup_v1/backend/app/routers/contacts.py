from fastapi import APIRouter, HTTPException
from typing import List
from ..models import Contact

router = APIRouter(
    prefix="/contacts",
    tags=["contacts"],
    responses={404: {"description": "Not found"}},
)

contacts = []
current_id = 0

@router.get("/", response_model=List[Contact])
async def read_contacts():
    return contacts

@router.post("/", response_model=Contact)
async def create_contact(contact: Contact):
    global current_id
    current_id += 1
    contact.id = current_id
    contacts.append(contact)
    return contact

@router.get("/{contact_id}", response_model=Contact)
async def read_contact(contact_id: int):
    for contact in contacts:
        if contact.id == contact_id:
            return contact
    raise HTTPException(status_code=404, detail="Contact not found")

@router.put("/{contact_id}", response_model=Contact)
async def update_contact(contact_id: int, updated_contact: Contact):
    for i, contact in enumerate(contacts):
        if contact.id == contact_id:
            updated_contact.id = contact_id
            contacts[i] = updated_contact
            return updated_contact
    raise HTTPException(status_code=404, detail="Contact not found")

@router.delete("/{contact_id}")
async def delete_contact(contact_id: int):
    for i, contact in enumerate(contacts):
        if contact.id == contact_id:
            del contacts[i]
            return {"message": "Contact deleted"}
    raise HTTPException(status_code=404, detail="Contact not found")
