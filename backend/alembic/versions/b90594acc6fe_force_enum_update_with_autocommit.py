"""Force enum update with autocommit

Revision ID: b90594acc6fe
Revises: a6fb45b88af0
Create Date: 2025-11-22 19:12:53.625775

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = 'b90594acc6fe'
down_revision: Union[str, None] = 'a6fb45b88af0'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None



def upgrade():
    # 1. Run outside a transaction (Postgres requires this for enum changes)
    op.execute("COMMIT")

    # 2. Rename old enum
    op.execute("ALTER TYPE userrole_enum RENAME TO userrole_enum_old")

    # 3. Create new enum
    op.execute("CREATE TYPE userrole_enum AS ENUM ('admin', 'employee', 'customer')")

    # 4. Update column to use new enum
    op.execute("""
        ALTER TABLE users
        ALTER COLUMN role
        TYPE userrole_enum
        USING LOWER(role::text)::userrole_enum
    """)

    # 5. Drop old enum
    op.execute("DROP TYPE userrole_enum_old")


def downgrade():
    op.execute("COMMIT")
    op.execute("ALTER TYPE userrole_enum RENAME TO userrole_enum_new")
    op.execute("CREATE TYPE userrole_enum AS ENUM ('ADMIN', 'DESIGN', 'FULFILLMENT', 'CLIENT')")
    op.execute("""
        ALTER TABLE users
        ALTER COLUMN role
        TYPE userrole_enum
        USING UPPER(role::text)::userrole_enum
    """)
    op.execute("DROP TYPE userrole_enum_new")
