export const openapi = {
  "openapi": "3.0.3",
  "info": {
    "title": "Corporate API",
    "version": "1.0.0"
  },
  "components": {
    "securitySchemes": {
      "ApiKey": {
        "type": "apiKey",
        "in": "header",
        "name": "X-API-KEY"
      }
    }
  },
  "paths": {
    "/health": {
      "get": {
        "summary": "Status",
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/v1/users": {
      "get": {
        "summary": "Listar usuários",
        "security": [
          {
            "ApiKey": []
          }
        ],
        "parameters": [
          {
            "name": "page",
            "in": "query",
            "required": false,
            "schema": {
              "type": "integer",
              "default": 1
            }
          },
          {
            "name": "limit",
            "in": "query",
            "required": false,
            "schema": {
              "type": "integer",
              "default": 20,
              "maximum": 100
            }
          }
        ],
        "responses": {
          "200": {
            "description": "Lista"
          },
          "400": {
            "description": "Paginação inválida"
          },
          "401": {
            "description": "Sem chave"
          }
        }
      },
      "post": {
        "summary": "Criar usuário",
        "security": [
          {
            "ApiKey": []
          }
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "required": [
                  "name",
                  "email"
                ],
                "properties": {
                  "name": {
                    "type": "string",
                    "minLength": 3,
                    "maxLength": 100
                  },
                  "email": {
                    "type": "string",
                    "format": "email"
                  },
                  "role": {
                    "type": "string",
                    "enum": [
                      "ADMIN",
                      "USER",
                      "MANAGER"
                    ]
                  }
                }
              }
            }
          }
        },
        "responses": {
          "201": {
            "description": "Criado"
          },
          "400": {
            "description": "Dados inválidos"
          },
          "401": {
            "description": "Sem chave"
          },
          "409": {
            "description": "E-mail já existe"
          }
        }
      }
    },
    "/api/v1/users/{id}": {
      "get": {
        "summary": "Buscar por ID",
        "security": [
          {
            "ApiKey": []
          }
        ],
        "parameters": [
          {
            "name": "id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string",
              "format": "uuid"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "Usuário"
          },
          "400": {
            "description": "ID inválido"
          },
          "401": {
            "description": "Sem chave"
          },
          "404": {
            "description": "Não encontrado"
          }
        }
      }
    }
  }
};
