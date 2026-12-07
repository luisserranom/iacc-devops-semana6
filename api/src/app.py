
from flask import Flask, jsonify, request

# =========================================
# 1. CREACIÓN DE LA APLICACIÓN FLASK
# =========================================

app = Flask(__name__)


# =========================================
# 2. CATÁLOGO DE DOCUMENTOS SIMULADOS
# =========================================

DOCUMENTOS = [
    {
        "id": 1,
        "codigo": "ADM-001",
        "titulo": "Formulario de solicitud interna",
        "categoria": "Formularios",
        "descripcion": "Permite registrar solicitudes administrativas internas."
    },
    {
        "id": 2,
        "codigo": "ADM-002",
        "titulo": "Formulario de rendición de gastos",
        "categoria": "Formularios",
        "descripcion": "Documento utilizado para rendir gastos administrativos."
    },
    {
        "id": 3,
        "codigo": "ADM-003",
        "titulo": "Formulario de vacaciones",
        "categoria": "Formularios",
        "descripcion": "Permite registrar solicitudes de vacaciones del personal."
    },
    {
        "id": 4,
        "codigo": "ADM-004",
        "titulo": "Manual de archivo documental",
        "categoria": "Manuales",
        "descripcion": "Describe el procedimiento de organización de documentos."
    },
    {
        "id": 5,
        "codigo": "ADM-005",
        "titulo": "Manual de atención interna",
        "categoria": "Manuales",
        "descripcion": "Establece procedimientos de atención administrativa."
    },
    {
        "id": 6,
        "codigo": "ADM-006",
        "titulo": "Manual de procesos administrativos",
        "categoria": "Manuales",
        "descripcion": "Contiene orientaciones sobre los procesos internos."
    },
    {
        "id": 7,
        "codigo": "ADM-007",
        "titulo": "Política de seguridad de la información",
        "categoria": "Políticas",
        "descripcion": "Establece medidas de protección de la información."
    },
    {
        "id": 8,
        "codigo": "ADM-008",
        "titulo": "Política de uso de recursos",
        "categoria": "Políticas",
        "descripcion": "Define reglas para utilizar recursos institucionales."
    },
    {
        "id": 9,
        "codigo": "ADM-009",
        "titulo": "Política de conservación documental",
        "categoria": "Políticas",
        "descripcion": "Establece criterios para conservar documentos."
    }
]


# =========================================
# 3. ENDPOINT DE ESTADO DE LA API
# =========================================

@app.get("/health")
def comprobar_estado():
    return jsonify({
        "status": "ok",
        "service": "catalogo-api"
    }), 200


# =========================================
# 4. ENDPOINT DEL CATÁLOGO DOCUMENTAL
# =========================================

@app.get("/api/documentos")
def obtener_documentos():

    categoria = request.args.get(
        "categoria", default="", type=str
    ).strip()

    if categoria:
        resultado = [
            documento for documento in DOCUMENTOS
            if documento["categoria"].casefold()
            == categoria.casefold()
        ]
    else:
        resultado = DOCUMENTOS

    return jsonify({
        "documentos": resultado,
        "total": len(resultado)
    }), 200


# =========================================
# 5. EJECUCIÓN LOCAL DE DESARROLLO
# =========================================

if __name__ == "__main__":
    app.run(
        host="127.0.0.1",
        port=5000,
        debug=False
    )
