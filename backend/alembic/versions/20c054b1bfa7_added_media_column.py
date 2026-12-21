"""added media column

Revision ID: 20c054b1bfa7
Revises: f5bc6d1e4aed
Create Date: 2026-12-21 10:06:39.485104

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = '20c054b1bfa7'
down_revision: Union[str, Sequence[str], None] = 'f5bc6d1e4aed'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.add_column('reports', sa.Column('media', sa.Text(), nullable=True))

def downgrade() -> None:
    op.drop_column('reports', 'media')