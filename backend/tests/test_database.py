import pytest
from sqlalchemy import select

from app.database.base import Base
from app.database.session import check_database, get_engine, get_session_factory
from app.models import Machine

pytestmark = pytest.mark.skipif(
    check_database() != "up", reason="PostgreSQL is not reachable"
)


def test_machine_roundtrip_is_rolled_back() -> None:
    Base.metadata.create_all(get_engine())
    with get_session_factory()() as session:
        session.add(Machine(name="pytest-temp-machine"))
        session.flush()
        found = session.scalar(select(Machine).where(Machine.name == "pytest-temp-machine"))
        assert found is not None
        assert found.id is not None
        session.rollback()
