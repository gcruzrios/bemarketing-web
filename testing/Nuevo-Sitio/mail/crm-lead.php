<?php
/**
 * Envía la solicitud del formulario web al CRM como lead
 * (POST /agent/leads/upsert). La API key vive en crm-config.php.
 * Un fallo aquí nunca interrumpe el envío del correo.
 */

declare(strict_types=1);

function crmCompanyType(string $sector): string
{
    $types = [
        'Hotel boutique' => 'hotel', 'Hotel / alojamiento' => 'hotel',
        'Boutique hotel' => 'hotel', 'Hotel / lodging' => 'hotel',
        'Restaurante' => 'restaurant', 'Restaurant' => 'restaurant',
        'Cafetería' => 'cafe', 'Café' => 'cafe',
        'Finca / experiencia turística' => 'tour_operator',
        'Farm stay / tourism experience' => 'tour_operator',
    ];
    return $types[$sector] ?? 'other';
}

function crmLeadPayload(array $d): array
{
    $parts = preg_split('/\s+/u', $d['name'], -1, PREG_SPLIT_NO_EMPTY) ?: [$d['name']];
    // Con 3 o más palabras se asume nombre + dos apellidos.
    $firstCount = max(1, count($parts) - 2);
    $first = implode(' ', array_slice($parts, 0, $firstCount));
    $last = implode(' ', array_slice($parts, $firstCount));

    $lines = [];
    foreach (['Solicitud' => 'interest', 'Sector' => 'sector', 'Tamaño' => 'size',
              'Prioridades' => 'needs', 'Mensaje' => 'message'] as $label => $key) {
        if ($d[$key] !== '') {
            $lines[] = "{$label}: {$d[$key]}";
        }
    }
    $summary = implode("\n", $lines);

    $fields = [
        'company_name'       => $d['business'],
        'company_type'       => crmCompanyType($d['sector']),
        'contact_first_name' => mb_substr($first, 0, 100),
        'contact_last_name'  => mb_substr($last, 0, 100),
        'email'              => $d['email'],
        'whatsapp'           => $d['phone'],
        'interest_summary'   => mb_substr($summary, 0, 4000),
    ];

    return [
        'source'           => 'website',
        'source_reference' => 'web:' . ($d['form_origin'] !== '' ? mb_substr($d['form_origin'], 0, 100) : 'contacto'),
        'first_message'    => $d['message'] !== '' ? mb_substr($d['message'], 0, 4000) : null,
        'fields'           => array_filter($fields, static fn (string $v): bool => $v !== ''),
        // Queda en la bitácora aunque el lead ya exista y no se sobrescriban sus campos.
        'agent_note'       => mb_substr("Formulario web\n" . $summary, 0, 2000),
    ];
}

/** Devuelve un texto corto para el log. No lanza excepciones. */
function sendLeadToCrm(array $data): string
{
    try {
        $file = __DIR__ . '/crm-config.php';
        if (!is_file($file)) {
            return 'CRM omitido: falta crm-config.php';
        }
        $config = require $file;
        if (empty($config['url']) || empty($config['api_key'])) {
            return 'CRM omitido: falta url o api_key';
        }
        if (!function_exists('curl_init')) {
            return 'CRM ERROR: PHP sin la extensión curl';
        }

        $json = json_encode(crmLeadPayload($data), JSON_UNESCAPED_UNICODE | JSON_INVALID_UTF8_SUBSTITUTE | JSON_THROW_ON_ERROR);
        $ch = curl_init($config['url']);
        curl_setopt_array($ch, [
            CURLOPT_POST           => true,
            CURLOPT_POSTFIELDS     => $json,
            CURLOPT_HTTPHEADER     => ['Content-Type: application/json', 'X-API-Key: ' . $config['api_key']],
            CURLOPT_RETURNTRANSFER => true,
            CURLOPT_CONNECTTIMEOUT => 5,
            CURLOPT_TIMEOUT        => 10,
        ]);
        $body = curl_exec($ch);
        $status = (int) curl_getinfo($ch, CURLINFO_HTTP_CODE);

        if ($body === false) {
            return 'CRM ERROR: ' . curl_error($ch);
        }
        if ($status < 200 || $status >= 300) {
            return "CRM ERROR HTTP {$status}: " . mb_substr(str_replace(["\r", "\n"], ' ', $body), 0, 300);
        }
        $res = json_decode($body, true);
        return 'CRM OK lead=' . ($res['lead_id'] ?? '?') . (!empty($res['created']) ? ' (nuevo)' : ' (existente)');
    } catch (\Throwable $ex) {
        return 'CRM ERROR: ' . $ex->getMessage();
    }
}
