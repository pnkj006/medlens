"""Marketplace Routes"""
from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
from typing import List
from sqlalchemy.orm import Session
from database.connection import get_db
from database.models import Product, Order
from utils.auth_utils import get_current_user
from services.payment_service import create_order as _create_order
import json

router = APIRouter()


@router.get("/products")
def list_products(category: str = None, db: Session = Depends(get_db)):
    q = db.query(Product).filter(Product.is_active == 1)
    if category:
        q = q.filter(Product.category.ilike(f"%{category}%"))
    products = q.all()
    return [
        {
            "id": p.id, "name": p.name, "category": p.category,
            "price": p.price, "description": p.description,
            "image_url": p.image_url, "rating": p.rating,
            "reviews": p.total_reviews, "stock": p.stock,
        }
        for p in products
    ]


@router.get("/products/{product_id}")
def get_product(product_id: int, db: Session = Depends(get_db)):
    p = db.query(Product).filter(Product.id == product_id).first()
    if not p:
        raise HTTPException(404, "Product not found")
    return p


class OrderItem(BaseModel):
    product_id: int
    qty: int


class PlaceOrderRequest(BaseModel):
    items: List[OrderItem]
    delivery_address: str


@router.post("/order")
def place_order(
    payload: PlaceOrderRequest,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user),
):
    total = 0
    items_detail = []

    for item in payload.items:
        product = db.query(Product).filter(Product.id == item.product_id).first()
        if not product:
            raise HTTPException(404, f"Product {item.product_id} not found")
        if product.stock < item.qty:
            raise HTTPException(400, f"Insufficient stock for {product.name}")
        subtotal = product.price * item.qty
        total += subtotal
        items_detail.append({
            "product_id": product.id, "name": product.name,
            "qty": item.qty, "price": product.price, "subtotal": subtotal,
        })

    # GST 18%
    gst = round(total * 0.18, 2)
    total_with_gst = total + gst

    payment_order = _create_order(
        amount_inr=total_with_gst,
        notes={"reference_type": "order"},
    )

    order = Order(
        user_id=current_user.id,
        items=json.dumps(items_detail),
        total_price=total_with_gst,
        delivery_address=payload.delivery_address,
        status="pending",
    )
    db.add(order)
    db.commit()
    db.refresh(order)

    return {
        "order_id": order.id,
        "subtotal": total,
        "gst": gst,
        "total": total_with_gst,
        "payment_order": payment_order,
    }
