<?php
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, GET, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

// Handle preflight OPTIONS request
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // Get form data
    $name = isset($_POST['name']) ? $_POST['name'] : '';
    $email = isset($_POST['email']) ? $_POST['email'] : '';
    $company = isset($_POST['company']) ? $_POST['company'] : '';
    $subject = isset($_POST['subject']) ? $_POST['subject'] : '';
    $message = isset($_POST['message']) ? $_POST['message'] : '';
    
    // Validate required fields
    if (empty($name) || empty($email) || empty($subject) || empty($message)) {
        http_response_code(400);
        echo json_encode(['success' => false, 'message' => 'All required fields must be filled.']);
        exit;
    }
    
    // Sanitize input data
    $name = htmlspecialchars(strip_tags($name));
    $email = filter_var($email, FILTER_SANITIZE_EMAIL);
    $company = htmlspecialchars(strip_tags($company));
    $subject = htmlspecialchars(strip_tags($subject));
    $message = htmlspecialchars(strip_tags($message));
    
    // Validate email
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        http_response_code(400);
        echo json_encode(['success' => false, 'message' => 'Invalid email address.']);
        exit;
    }
    
    // Handle file upload
    $attachment = null;
    $attachment_name = '';
    if (isset($_FILES['resume']) && $_FILES['resume']['error'] === UPLOAD_ERR_OK) {
        $allowed_types = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
        $file_type = $_FILES['resume']['type'];
        $file_size = $_FILES['resume']['size'];
        $max_size = 5 * 1024 * 1024; // 5MB
        
        if (!in_array($file_type, $allowed_types)) {
            http_response_code(400);
            echo json_encode(['success' => false, 'message' => 'Invalid file type. Only PDF, DOC, and DOCX files are allowed.']);
            exit;
        }
        
        if ($file_size > $max_size) {
            http_response_code(400);
            echo json_encode(['success' => false, 'message' => 'File size too large. Maximum size is 5MB.']);
            exit;
        }
        
        $attachment = file_get_contents($_FILES['resume']['tmp_name']);
        $attachment_name = $_FILES['resume']['name'];
    }
    
    // Email configuration
    $to = 'info@voltindusev.com';
    $email_subject = 'Contact Form Submission: ' . $subject;
    
    // Create unique boundary for multipart email
    $boundary = md5(time());
    
    // Create HTML email body
    $email_body = '<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>Contact Form Submission</title>
    <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background-color: #f8f9fa; padding: 20px; border-radius: 5px; margin-bottom: 20px; }
        .field { margin-bottom: 15px; }
        .label { font-weight: bold; color: #555; }
        .value { margin-top: 5px; }
        .message { background-color: #f8f9fa; padding: 15px; border-radius: 5px; white-space: pre-line; }
        .attachment { background-color: #e8f5e8; padding: 10px; border-radius: 5px; margin-top: 15px; }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h2>New Contact Form Submission</h2>
            <p>You have received a new message from your website contact form.</p>
        </div>
        
        <div class="field">
            <div class="label">Name:</div>
            <div class="value">' . $name . '</div>
        </div>
        
        <div class="field">
            <div class="label">Email:</div>
            <div class="value">' . $email . '</div>
        </div>';

if (!empty($company)) {
    $email_body .= '
        <div class="field">
            <div class="label">Company:</div>
            <div class="value">' . $company . '</div>
        </div>';
}

$email_body .= '
        <div class="field">
            <div class="label">Subject:</div>
            <div class="value">' . $subject . '</div>
        </div>
        
        <div class="field">
            <div class="label">Message:</div>
            <div class="message">' . $message . '</div>
        </div>';

if ($attachment) {
    $email_body .= '
        <div class="attachment">
            <div class="label">📎 Resume/CV Attached:</div>
            <div class="value">' . $attachment_name . '</div>
        </div>';
}

$email_body .= '
        <div style="margin-top: 30px; padding: 15px; background-color: #e9ecef; border-radius: 5px;">
            <small>This email was sent from the Volt Indus website contact form.</small>
        </div>
    </div>
</body>
</html>';;
    
    // Create multipart email with attachment
    if ($attachment) {
        // Headers for multipart email with attachment
        $headers = "MIME-Version: 1.0\r\n";
        $headers .= "From: $name <$email>\r\n";
        $headers .= "Reply-To: $email\r\n";
        $headers .= "Content-Type: multipart/mixed; boundary=\"$boundary\"\r\n";
        
        // Email body with HTML part
        $email_content = "--$boundary\r\n";
        $email_content .= "Content-Type: text/html; charset=UTF-8\r\n";
        $email_content .= "Content-Transfer-Encoding: 7bit\r\n\r\n";
        $email_content .= $email_body . "\r\n";
        
        // Attachment part
        $email_content .= "--$boundary\r\n";
        $email_content .= "Content-Type: application/octet-stream; name=\"$attachment_name\"\r\n";
        $email_content .= "Content-Transfer-Encoding: base64\r\n";
        $email_content .= "Content-Disposition: attachment; filename=\"$attachment_name\"\r\n\r\n";
        $email_content .= chunk_split(base64_encode($attachment)) . "\r\n";
        $email_content .= "--$boundary--";
        
    } else {
        // Simple HTML email without attachment
        $headers = "MIME-Version: 1.0\r\n";
        $headers .= "From: $name <$email>\r\n";
        $headers .= "Reply-To: $email\r\n";
        $headers .= "Content-Type: text/html; charset=UTF-8\r\n";
        
        $email_content = $email_body;
    }
    
    // Send email
    if (mail($to, $email_subject, $email_content, $headers)) {
        header('Content-Type: application/json');
        echo json_encode(['success' => true, 'message' => 'Email sent successfully']);
    } else {
        http_response_code(500);
        header('Content-Type: application/json');
        echo json_encode(['success' => false, 'message' => 'Failed to send email']);
    }
    
} else {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Method not allowed']);
}
?>