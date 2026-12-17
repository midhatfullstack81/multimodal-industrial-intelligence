from datetime import datetime
from typing import Optional

from sqlalchemy import JSON, Boolean, DateTime, Float, ForeignKey, String, func
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.database.base import Base


class Inspection(Base):
    """One image or video inspection run.

    result_source records where the result came from, so real model output is never
    confused with demo data. Expected values: 'trained_model', 'generic_model', 'demo'.
    """

    __tablename__ = "inspections"

    id: Mapped[int] = mapped_column(primary_key=True)
    machine_id: Mapped[int | None] = mapped_column(ForeignKey("machines.id"), default=None)
    media_type: Mapped[str] = mapped_column(String(10))  # 'image' or 'video'
    filename: Mapped[str] = mapped_column(String(255))
    model_name: Mapped[str] = mapped_column(String(120))
    result_source: Mapped[str] = mapped_column(String(20))
    status: Mapped[str] = mapped_column(String(20), default="pending")
    anomaly_score: Mapped[float | None] = mapped_column(Float, default=None)
    is_anomalous: Mapped[bool | None] = mapped_column(Boolean, default=None)
    result: Mapped[dict | None] = mapped_column(JSON, default=None)
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), server_default=func.now()
    )

    machine: Mapped[Optional["Machine"]] = relationship(back_populates="inspections")
