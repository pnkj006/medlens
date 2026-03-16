"""Initial schema - Medlens database tables

Revision ID: 001_initial
Create Date: 2025-03-13
"""
from alembic import op
import sqlalchemy as sa

revision = '001_initial'
down_revision = None
branch_labels = None
depends_on = None


def upgrade() -> None:
    # ── users ────────────────────────────────────────────────────────────────
    op.create_table('users',
        sa.Column('id', sa.Integer(), nullable=False),
        sa.Column('name', sa.String(100), nullable=False),
        sa.Column('email', sa.String(255), nullable=False),
        sa.Column('password_hash', sa.String(255), nullable=False),
        sa.Column('age', sa.Integer(), nullable=True),
        sa.Column('gender', sa.String(20), nullable=True),
        sa.Column('height_cm', sa.Float(), nullable=True),
        sa.Column('weight_kg', sa.Float(), nullable=True),
        sa.Column('food_preference', sa.Enum('veg', 'nonveg', name='foodpreference'), nullable=True),
        sa.Column('created_at', sa.DateTime(timezone=True), server_default=sa.text('now()'), nullable=True),
        sa.Column('updated_at', sa.DateTime(timezone=True), nullable=True),
        sa.PrimaryKeyConstraint('id'),
    )
    op.create_index('ix_users_email', 'users', ['email'], unique=True)
    op.create_index('ix_users_id', 'users', ['id'])

    # ── reports ───────────────────────────────────────────────────────────────
    op.create_table('reports',
        sa.Column('id', sa.Integer(), nullable=False),
        sa.Column('user_id', sa.Integer(), nullable=False),
        sa.Column('report_file', sa.String(500), nullable=True),
        sa.Column('ocr_text', sa.Text(), nullable=True),
        sa.Column('report_summary', sa.Text(), nullable=True),
        sa.Column('abnormal_markers', sa.Text(), nullable=True),
        sa.Column('risk_analysis', sa.Text(), nullable=True),
        sa.Column('diet_plan', sa.Text(), nullable=True),
        sa.Column('weekly_meal_plan', sa.Text(), nullable=True),
        sa.Column('health_score', sa.Integer(), nullable=True),
        sa.Column('created_at', sa.DateTime(timezone=True), server_default=sa.text('now()'), nullable=True),
        sa.ForeignKeyConstraint(['user_id'], ['users.id'], ondelete='CASCADE'),
        sa.PrimaryKeyConstraint('id'),
    )

    # ── doctors ───────────────────────────────────────────────────────────────
    op.create_table('doctors',
        sa.Column('id', sa.Integer(), nullable=False),
        sa.Column('name', sa.String(100), nullable=False),
        sa.Column('specialization', sa.String(100), nullable=True),
        sa.Column('hospital', sa.String(200), nullable=True),
        sa.Column('experience_years', sa.Integer(), nullable=True),
        sa.Column('location', sa.String(100), nullable=True),
        sa.Column('consultation_fee', sa.Float(), nullable=True),
        sa.Column('rating', sa.Float(), nullable=True),
        sa.Column('total_reviews', sa.Integer(), nullable=True),
        sa.Column('bio', sa.Text(), nullable=True),
        sa.Column('profile_image', sa.String(500), nullable=True),
        sa.Column('available_slots', sa.Text(), nullable=True),
        sa.Column('is_active', sa.Integer(), nullable=True),
        sa.PrimaryKeyConstraint('id'),
    )

    # ── labs ──────────────────────────────────────────────────────────────────
    op.create_table('labs',
        sa.Column('id', sa.Integer(), nullable=False),
        sa.Column('name', sa.String(200), nullable=False),
        sa.Column('location', sa.String(200), nullable=True),
        sa.Column('available_tests', sa.Text(), nullable=True),
        sa.Column('base_price', sa.Float(), nullable=True),
        sa.Column('rating', sa.Float(), nullable=True),
        sa.Column('is_active', sa.Integer(), nullable=True),
        sa.PrimaryKeyConstraint('id'),
    )

    # ── products ──────────────────────────────────────────────────────────────
    op.create_table('products',
        sa.Column('id', sa.Integer(), nullable=False),
        sa.Column('name', sa.String(200), nullable=False),
        sa.Column('category', sa.String(100), nullable=True),
        sa.Column('price', sa.Float(), nullable=False),
        sa.Column('description', sa.Text(), nullable=True),
        sa.Column('image_url', sa.String(500), nullable=True),
        sa.Column('stock', sa.Integer(), nullable=True),
        sa.Column('rating', sa.Float(), nullable=True),
        sa.Column('total_reviews', sa.Integer(), nullable=True),
        sa.Column('is_active', sa.Integer(), nullable=True),
        sa.PrimaryKeyConstraint('id'),
    )

    # ── payments ──────────────────────────────────────────────────────────────
    op.create_table('payments',
        sa.Column('id', sa.Integer(), nullable=False),
        sa.Column('user_id', sa.Integer(), nullable=False),
        sa.Column('amount', sa.Float(), nullable=False),
        sa.Column('currency', sa.String(10), nullable=True),
        sa.Column('payment_method', sa.String(50), nullable=True),
        sa.Column('gateway', sa.String(50), nullable=True),
        sa.Column('gateway_order_id', sa.String(200), nullable=True),
        sa.Column('gateway_payment_id', sa.String(200), nullable=True),
        sa.Column('payment_status', sa.Enum('pending','paid','failed','refunded', name='paymentstatus'), nullable=True),
        sa.Column('reference_type', sa.String(50), nullable=True),
        sa.Column('reference_id', sa.Integer(), nullable=True),
        sa.Column('created_at', sa.DateTime(timezone=True), server_default=sa.text('now()'), nullable=True),
        sa.ForeignKeyConstraint(['user_id'], ['users.id']),
        sa.PrimaryKeyConstraint('id'),
    )

    # ── appointments ──────────────────────────────────────────────────────────
    op.create_table('appointments',
        sa.Column('id', sa.Integer(), nullable=False),
        sa.Column('user_id', sa.Integer(), nullable=False),
        sa.Column('doctor_id', sa.Integer(), nullable=False),
        sa.Column('appointment_date', sa.String(20), nullable=True),
        sa.Column('appointment_time', sa.String(20), nullable=True),
        sa.Column('payment_id', sa.Integer(), nullable=True),
        sa.Column('status', sa.Enum('pending','confirmed','completed','cancelled', name='bookingstatus'), nullable=True),
        sa.Column('notes', sa.Text(), nullable=True),
        sa.Column('created_at', sa.DateTime(timezone=True), server_default=sa.text('now()'), nullable=True),
        sa.ForeignKeyConstraint(['doctor_id'], ['doctors.id']),
        sa.ForeignKeyConstraint(['payment_id'], ['payments.id']),
        sa.ForeignKeyConstraint(['user_id'], ['users.id']),
        sa.PrimaryKeyConstraint('id'),
    )

    # ── lab_bookings ──────────────────────────────────────────────────────────
    op.create_table('lab_bookings',
        sa.Column('id', sa.Integer(), nullable=False),
        sa.Column('user_id', sa.Integer(), nullable=False),
        sa.Column('lab_id', sa.Integer(), nullable=False),
        sa.Column('test_name', sa.String(200), nullable=True),
        sa.Column('collection_date', sa.String(20), nullable=True),
        sa.Column('collection_time', sa.String(50), nullable=True),
        sa.Column('collection_address', sa.Text(), nullable=True),
        sa.Column('payment_id', sa.Integer(), nullable=True),
        sa.Column('status', sa.Enum('pending','confirmed','completed','cancelled', name='bookingstatus'), nullable=True),
        sa.Column('created_at', sa.DateTime(timezone=True), server_default=sa.text('now()'), nullable=True),
        sa.ForeignKeyConstraint(['lab_id'], ['labs.id']),
        sa.ForeignKeyConstraint(['payment_id'], ['payments.id']),
        sa.ForeignKeyConstraint(['user_id'], ['users.id']),
        sa.PrimaryKeyConstraint('id'),
    )

    # ── orders ────────────────────────────────────────────────────────────────
    op.create_table('orders',
        sa.Column('id', sa.Integer(), nullable=False),
        sa.Column('user_id', sa.Integer(), nullable=False),
        sa.Column('items', sa.Text(), nullable=True),
        sa.Column('total_price', sa.Float(), nullable=True),
        sa.Column('payment_id', sa.Integer(), nullable=True),
        sa.Column('status', sa.String(50), nullable=True),
        sa.Column('delivery_address', sa.Text(), nullable=True),
        sa.Column('created_at', sa.DateTime(timezone=True), server_default=sa.text('now()'), nullable=True),
        sa.ForeignKeyConstraint(['payment_id'], ['payments.id']),
        sa.ForeignKeyConstraint(['user_id'], ['users.id']),
        sa.PrimaryKeyConstraint('id'),
    )


def downgrade() -> None:
    op.drop_table('orders')
    op.drop_table('lab_bookings')
    op.drop_table('appointments')
    op.drop_table('payments')
    op.drop_table('products')
    op.drop_table('labs')
    op.drop_table('doctors')
    op.drop_table('reports')
    op.drop_table('users')
