<?php
/*
 * ICT ROOM - O'LEVEL CBC CONTACT FORM BACKEND
 * Led by WASSWA ELVIS
 * Permanent destination: elviswasswa161@gmail.com
 */
header('Content-Type: application/json; charset=UTF-8');

$destinationEmail = 'elviswasswa161@gmail.com';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Invalid request method.']);
    exit;
}

// Hidden honeypot field for simple bot/spam protection.
if (!empty($_POST['website'] ?? '')) {
    echo json_encode(['success' => true, 'message' => 'Message received.']);
    exit;
}

$name = trim($_POST['name'] ?? '');
$email = trim($_POST['email'] ?? '');
$topic = trim($_POST['topic'] ?? '');
$message = trim($_POST['message'] ?? '');

if ($name === '' || $topic === '' || $message === '') {
    http_response_code(422);
    echo json_encode(['success' => false, 'message' => 'Please complete all required fields.']);
    exit;
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(422);
    echo json_encode(['success' => false, 'message' => 'Please enter a valid email address.']);
    exit;
}

// Prevent header injection.
$name = preg_replace('/[\r\n]+/', ' ', $name);
$email = preg_replace('/[\r\n]+/', '', $email);
$topic = preg_replace('/[\r\n]+/', ' ', $topic);

$subject = 'ICT ROOM Website Enquiry - ' . $topic;
$body = "ICT ROOM - NEW WEBSITE ENQUIRY\n\n" .
        "Name: {$name}\n" .
        "Email: {$email}\n" .
        "Topic: {$topic}\n\n" .
        "Message:\n{$message}\n\n" .
        "----------------------------------------\n" .
        "ICT ROOM\n" .
        "Led by WASSWA ELVIS\n" .
        "ICT Educator & Learners Resources Provider\n" .
        "Motto: Embracing ICT, Developing Skills, Creating Solutions.\n";

$headers = "From: ICT ROOM <{$destinationEmail}>\r\n" .
           "Reply-To: {$email}\r\n" .
           "MIME-Version: 1.0\r\n" .
           "Content-Type: text/plain; charset=UTF-8\r\n";

$sent = mail($destinationEmail, $subject, $body, $headers);

if ($sent) {
    echo json_encode(['success' => true, 'message' => 'Message sent successfully.']);
} else {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message' => 'The hosting mail service could not send the message. Please email elviswasswa161@gmail.com directly.'
    ]);
}
?>
