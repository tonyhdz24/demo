"""Update userrole enum

Revision ID: a6fb45b88af0
Revises: fce7f51e65c7
Create Date: 2025-11-22 18:46:36.024670

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = 'a6fb45b88af0'
down_revision: Union[str, None] = 'fce7f51e65c7'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None



old_enum = sa.Enum('ADMIN', 'DESIGN', 'FULFILLMENT', 'CLIENT', name='userrole_enum')
new_enum = sa.Enum('admin', 'employee', 'customer', name='userrole_enum')


def upgrade():
    # 1. Create new enum with temporary name
    op.execute("ALTER TYPE userrole_enum RENAME TO userrole_enum_old")
    op.execute("CREATE TYPE userrole_enum AS ENUM ('admin', 'employee', 'customer')")

    # 2. Alter column to new enum type
    op.execute("""
        ALTER TABLE users 
        ALTER COLUMN role 
        TYPE userrole_enum
        USING
        LOWER(role::text)::userrole_enum
    """)

    # 3. Drop old enum
    op.execute("DROP TYPE userrole_enum_old")


def downgrade():
    # reverse migration if needed
    op.execute("ALTER TYPE userrole_enum RENAME TO userrole_enum_new")
    op.execute("CREATE TYPE userrole_enum AS ENUM ('ADMIN', 'DESIGN', 'FULFILLMENT', 'CLIENT')")
    op.execute("""
        ALTER TABLE users
        ALTER COLUMN role
        TYPE userrole_enum
        USING UPPER(role::text)::userrole_enum
    """)
    op.execute("DROP TYPE userrole_enum_new")
