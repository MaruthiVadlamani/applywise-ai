"""Add hashed password to users

Revision ID: 90e1d474ebff
Revises:
Create Date: 2026-07-03 08:36:00.037427
"""

from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


revision: str = "90e1d474ebff"
down_revision: Union[str, Sequence[str], None] = None
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.add_column(
        "users",
        sa.Column("hashed_password", sa.String(), nullable=True),
    )

    op.alter_column(
        "users",
        "clerk_id",
        existing_type=sa.VARCHAR(),
        nullable=True,
    )


def downgrade() -> None:
    op.alter_column(
        "users",
        "clerk_id",
        existing_type=sa.VARCHAR(),
        nullable=False,
    )

    op.drop_column("users", "hashed_password")