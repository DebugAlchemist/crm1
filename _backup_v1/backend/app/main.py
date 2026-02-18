from fastapi import FastAPI, Request
from fastapi.responses import JSONResponse
from .routers import contacts, deals, tasks

app = FastAPI(title="CRM Backend API", version="0.1.0")

# Global Exception Handler
@app.exception_handler(Exception)
async def global_exception_handler(request: Request, exc: Exception):
    return JSONResponse(
        status_code=500,
        content={"message": f"An unexpected error occurred: {str(exc)}"},
    )

# Health Check
@app.get("/health")
async def health_check():
    return {"status": "ok"}

# Include Routers
app.include_router(contacts.router)
app.include_router(deals.router)
app.include_router(tasks.router)
