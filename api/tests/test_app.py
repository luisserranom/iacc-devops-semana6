
import pytest
from src.app import app


# =========================================
# 1. CONFIGURACIÓN DEL CLIENTE DE PRUEBAS
# =========================================

@pytest.fixture
def cliente():
    app.config["TESTING"] = True

    with app.test_client() as cliente_prueba:
        yield cliente_prueba


# =========================================
# 2. COMPROBAR EL ESTADO DE LA API
# =========================================

def test_endpoint_health(cliente):
    respuesta = cliente.get("/health")

    assert respuesta.status_code == 200

    datos = respuesta.get_json()

    assert datos["status"] == "ok"
    assert datos["service"] == "catalogo-api"


# =========================================
# 3. COMPROBAR EL CATÁLOGO COMPLETO
# =========================================

def test_catalogo_documentos(cliente):
    respuesta = cliente.get("/api/documentos")

    assert respuesta.status_code == 200

    datos = respuesta.get_json()

    assert len(datos["documentos"]) == 9
    assert datos["total"] == 9


# =========================================
# 4. VALIDAR LA ESTRUCTURA DE LOS DOCUMENTOS
# =========================================

def test_estructura_documentos(cliente):
    respuesta = cliente.get("/api/documentos")
    datos = respuesta.get_json()

    campos_requeridos = {
        "id",
        "codigo",
        "titulo",
        "categoria",
        "descripcion"
    }

    for documento in datos["documentos"]:
        assert campos_requeridos.issubset(documento.keys())


# =========================================
# 5. COMPROBAR FILTRO POR CATEGORÍA
# =========================================

def test_filtro_formularios(cliente):
    respuesta = cliente.get(
        "/api/documentos?categoria=Formularios"
    )

    assert respuesta.status_code == 200

    datos = respuesta.get_json()

    assert datos["total"] == 3

    for documento in datos["documentos"]:
        assert documento["categoria"] == "Formularios"


# =========================================
# 6. COMPROBAR CATEGORÍA INEXISTENTE
# =========================================

def test_categoria_inexistente(cliente):
    respuesta = cliente.get(
        "/api/documentos?categoria=Inexistente"
    )

    assert respuesta.status_code == 200

    datos = respuesta.get_json()

    assert datos["documentos"] == []
    assert datos["total"] == 0


# =========================================
# 7. COMPROBAR MÉTODO HTTP NO PERMITIDO
# =========================================

def test_metodo_post_no_permitido(cliente):
    respuesta = cliente.post("/api/documentos")

    assert respuesta.status_code == 405
