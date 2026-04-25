<?php
// Headers essenciais para CORS
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");

if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    http_response_code(200);
    exit();
}

require 'db.php';

$uri = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
$uriParts = explode('/', trim($uri, '/'));

if ($uriParts[0] !== 'api' || $uriParts[1] !== 'v1' || $uriParts[2] !== 'medicos') {
    http_response_code(404);
    echo json_encode(["erro" => "Rota não encontrada"]);
    exit();
}

$id = $uriParts[3] ?? null;
$method = $_SERVER['REQUEST_METHOD'];

switch ($method) {
    case 'GET':
        try {
            $stmt = $pdo->query("SELECT id, nome, CRM, UFCRM FROM medicos");
            echo json_encode($stmt->fetchAll(PDO::FETCH_ASSOC));
        } catch (PDOException $e) {
            http_response_code(500);
            echo json_encode(["erro" => "Erro ao buscar médicos."]);
        }
        break;

    case 'POST':
        $data = json_decode(file_get_contents("php://input"));
        if (!empty($data->nome) && !empty($data->CRM) && !empty($data->UFCRM)) {
            try {
                $sql = "INSERT INTO medicos (nome, CRM, UFCRM) VALUES (:nome, :CRM, :UFCRM)";
                $stmt = $pdo->prepare($sql);
                $stmt->execute([':nome' => $data->nome, ':CRM' => $data->CRM, ':UFCRM' => $data->UFCRM]);
                http_response_code(201);
                echo json_encode(["mensagem" => "Médico criado com sucesso"]);
            } catch (PDOException $e) {
                http_response_code(500);
                echo json_encode(["erro" => "Erro ao cadastrar."]);
            }
        }
        break;

    case 'PUT':
        $data = json_decode(file_get_contents("php://input"));
        if ($id && !empty($data->nome) && !empty($data->CRM) && !empty($data->UFCRM)) {
            try {
                $sql = "UPDATE medicos SET nome = :nome, CRM = :CRM, UFCRM = :UFCRM WHERE id = :id";
                $stmt = $pdo->prepare($sql);
                $stmt->execute([':nome' => $data->nome, ':CRM' => $data->CRM, ':UFCRM' => $data->UFCRM, ':id' => $id]);
                echo json_encode(["mensagem" => "Médico atualizado com sucesso"]);
            } catch (PDOException $e) {
                http_response_code(500);
                echo json_encode(["erro" => "Erro ao atualizar."]);
            }
        }
        break;

    case 'DELETE':
        if ($id) {
            try {
                $stmt = $pdo->prepare("DELETE FROM medicos WHERE id = :id");
                $stmt->execute([':id' => $id]);
                echo json_encode(["mensagem" => "Médico excluído com sucesso"]);
            } catch (PDOException $e) {
                http_response_code(500);
                echo json_encode(["erro" => "Erro ao excluir."]);
            }
        }
        break;

    default:
        http_response_code(405);
        echo json_encode(["erro" => "Método não permitido"]);
        break;
}
?>