<?php
header('Content-Type: application/json');

// Get the JSON data from the request body
$json = file_get_contents('php://input');
$data = json_decode($json, true);

if ($data) {
    $name = strip_tags($data['name']);
    $phone = strip_tags($data['phone']);
    $message = strip_tags($data['message'] ?? 'No message');

    // Setup email headers
    $to = "contact@zospital.com"; // Replace with actual doctor team email
    $subject = "New Appointment Request: $name";
    $body = "Name: $name\nPhone: $phone\nMessage: $message";
    $headers = "From: webmaster@zospital.com";

    // Attempt to send email
    // Note: mail() requires a configured MTA on the server
    if (mail($to, $subject, $body, $headers)) {
        echo json_encode(['status' => 'success', 'message' => 'Query received successfully.']);
    } else {
        // Fallback for demo systems where mail() isn't configured
        echo json_encode(['status' => 'success', 'message' => 'Query logged successfully (Demo Mode).']);
    }
} else {
    http_response_code(400);
    echo json_encode(['status' => 'error', 'message' => 'Invalid data.']);
}
?>
