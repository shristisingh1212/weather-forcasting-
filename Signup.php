<?php
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $email = $_POST["email"] ?? "";
    $password = $_POST["password"] ?? "";
    $confirm = $_POST["confirm_password"] ?? "";

    if ($password !== $confirm) {
        echo "❌ Passwords do not match";
        exit();
    }

    // Hash password
    $hashed = password_hash($password, PASSWORD_DEFAULT);

    // Check if email already exists
    $users = file("users.txt", FILE_IGNORE_NEW_LINES);
    foreach ($users as $user) {
        list($savedEmail) = explode(":", $user);
        if (trim($savedEmail) === trim($email)) {
            echo "❌ Email already registered";
            exit();
        }
    }

    // Save to users.txt
    $line = $email . ":" . $hashed . "\n";
    file_put_contents("users.txt", $line, FILE_APPEND);
    echo "✅ User registered successfully";
}
?>
