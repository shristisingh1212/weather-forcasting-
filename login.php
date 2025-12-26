<?php
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $email = $_POST["email"] ?? "";
    $password = $_POST["password"] ?? "";

    $users = file("users.txt", FILE_IGNORE_NEW_LINES);

    foreach ($users as $user) {
        list($savedEmail, $savedHash) = explode(":", $user);
        if (trim($savedEmail) === trim($email)) {
            if (password_verify($password, $savedHash)) {
                echo "✅ Login successful";
                exit();
            } else {
                echo "❌ Incorrect password";
                exit();
            }
        }
    }

    echo "❌ Email not registered";
}
?>


