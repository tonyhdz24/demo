"""Fix user timestamp defaults"""

revision = "edf060f80ecd"
down_revision = "aba92f39db24"   # this is your initial schema revision
branch_labels = None
depends_on = None

from alembic import op
import sqlalchemy as sa
from sqlalchemy.sql import func

def upgrade():
    op.alter_column(
        'users',
        'updated_at',
        server_default=sa.text("NOW()"),
        existing_type=sa.DateTime(timezone=True),
        nullable=False
    )

def downgrade():
    op.alter_column(
        'users',
        'updated_at',
        server_default=None,
        existing_type=sa.DateTime(timezone=True),
        nullable=False
    )
