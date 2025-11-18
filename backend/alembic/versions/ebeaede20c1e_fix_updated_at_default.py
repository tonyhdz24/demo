"""fix updated_at default

Revision ID: ebeaede20c1e
Revises: edf060f80ecd
Create Date: 2025-11-18 04:02:24.183245

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = 'ebeaede20c1e'
down_revision: Union[str, None] = 'edf060f80ecd'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    """Upgrade schema."""
    pass


def downgrade() -> None:
    """Downgrade schema."""
    pass
