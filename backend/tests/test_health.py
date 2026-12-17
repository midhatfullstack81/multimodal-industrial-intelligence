from fastapi.testclient import TestClient

from app.main import app

client = TestClient(app)


def test_health_shape() -> None:
    response = client.get("/health")
    assert response.status_code == 200
    body = response.json()
    assert body["status"] in {"ok", "degraded"}
    assert body["database"] in {"up", "down", "not_configured"}
    assert body["service"] == "multimodal-industrial-intelligence-api"
    assert "version" in body
