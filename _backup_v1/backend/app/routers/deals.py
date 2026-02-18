from fastapi import APIRouter, HTTPException
from typing import List
from ..models import Deal

router = APIRouter(
    prefix="/deals",
    tags=["deals"],
    responses={404: {"description": "Not found"}},
)

deals = []
current_id = 0

@router.get("/", response_model=List[Deal])
async def read_deals():
    return deals

@router.post("/", response_model=Deal)
async def create_deal(deal: Deal):
    global current_id
    current_id += 1
    deal.id = current_id
    deals.append(deal)
    return deal

@router.get("/{deal_id}", response_model=Deal)
async def read_deal(deal_id: int):
    for deal in deals:
        if deal.id == deal_id:
            return deal
    raise HTTPException(status_code=404, detail="Deal not found")

@router.put("/{deal_id}", response_model=Deal)
async def update_deal(deal_id: int, updated_deal: Deal):
    for i, deal in enumerate(deals):
        if deal.id == deal_id:
            updated_deal.id = deal_id
            deals[i] = updated_deal
            return updated_deal
    raise HTTPException(status_code=404, detail="Deal not found")

@router.delete("/{deal_id}")
async def delete_deal(deal_id: int):
    for i, deal in enumerate(deals):
        if deal.id == deal_id:
            del deals[i]
            return {"message": "Deal deleted"}
    raise HTTPException(status_code=404, detail="Deal not found")
