# backend/app/api/__init__.py
from fastapi import APIRouter

# Import all route modules
from . import (
    auth,
    health,
    notes,
    users,
    jobs,
    comments,
    approval,
    audit_logs,
    order_file,
    orders,
    webhooks,
)

# Create the top-level router
router = APIRouter()

# Include each router with proper prefixes and tags
router.include_router(auth.router, prefix="/auth", tags=["auth"])
router.include_router(health.router, prefix="/health", tags=["health"])
router.include_router(users.router, prefix="/users", tags=["users"])
router.include_router(jobs.router, prefix="/jobs", tags=["jobs"])
router.include_router(comments.router, prefix="/comments", tags=["comments"])
router.include_router(approval.router, prefix="/approvals", tags=["approvals"])
router.include_router(audit_logs.router, prefix="/audit-logs", tags=["audit logs"])
router.include_router(notes.router, prefix="/jobs/{job_id}/notes", tags=["notes"])
router.include_router(order_file.router, prefix="/order-files", tags=["order files"])
router.include_router(orders.router)
router.include_router(webhooks.router, prefix="/webhooks", tags=["webhooks"])
