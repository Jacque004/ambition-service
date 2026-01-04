<?php
/**
 * Fichier de test pour vérifier la configuration de l'envoi d'emails
 * 
 * INSTRUCTIONS :
 * 1. Ouvrez ce fichier dans votre navigateur : http://localhost/Couleur_society/test-email.php
 * 2. Si vous voyez "Email envoyé avec succès !", la configuration fonctionne
 * 3. Vérifiez votre boîte mail (et le dossier spam)
 */

// Configuration
$to = "jacquesloemba@outlook.fr";
$subject = "Test d'envoi d'email - Ambition-service";
$message = "Ceci est un test d'envoi d'email depuis le serveur.\n\n";
$message .= "Si vous recevez cet email, la configuration fonctionne correctement.\n\n";
$message .= "Date du test : " . date('d/m/Y à H:i:s') . "\n";
$message .= "Serveur : " . $_SERVER['SERVER_NAME'] . "\n";

$headers = "From: Ambition-service <noreply@ambition-service.com>\r\n";
$headers .= "Reply-To: noreply@ambition-service.com\r\n";
$headers .= "Content-Type: text/plain; charset=UTF-8\r\n";
$headers .= "X-Mailer: PHP/" . phpversion();

?>
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Test d'envoi d'email</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            max-width: 800px;
            margin: 50px auto;
            padding: 20px;
            background: #f5f5f5;
        }
        .container {
            background: white;
            padding: 30px;
            border-radius: 8px;
            box-shadow: 0 2px 10px rgba(0,0,0,0.1);
        }
        .success {
            color: #10b981;
            background: #d1fae5;
            padding: 15px;
            border-radius: 5px;
            margin: 20px 0;
        }
        .error {
            color: #ef4444;
            background: #fee2e2;
            padding: 15px;
            border-radius: 5px;
            margin: 20px 0;
        }
        .info {
            background: #dbeafe;
            padding: 15px;
            border-radius: 5px;
            margin: 20px 0;
            color: #1e40af;
        }
        h1 {
            color: #1e40af;
        }
        code {
            background: #f3f4f6;
            padding: 2px 6px;
            border-radius: 3px;
            font-family: monospace;
        }
    </style>
</head>
<body>
    <div class="container">
        <h1>Test d'envoi d'email</h1>
        
        <div class="info">
            <strong>Email de destination :</strong> <?php echo htmlspecialchars($to); ?><br>
            <strong>Date du test :</strong> <?php echo date('d/m/Y à H:i:s'); ?>
        </div>

        <?php
        // Tenter d'envoyer l'email
        try {
            $result = mail($to, $subject, $message, $headers);
            
            if ($result) {
                echo '<div class="success">';
                echo '<strong>✓ Email envoyé avec succès !</strong><br>';
                echo 'Vérifiez votre boîte mail (et le dossier spam) à l\'adresse : <strong>' . htmlspecialchars($to) . '</strong>';
                echo '</div>';
            } else {
                echo '<div class="error">';
                echo '<strong>✗ Erreur lors de l\'envoi de l\'email</strong><br>';
                echo 'La fonction <code>mail()</code> a retourné <code>false</code>.';
                echo '</div>';
            }
        } catch (Exception $e) {
            echo '<div class="error">';
            echo '<strong>✗ Exception :</strong> ' . htmlspecialchars($e->getMessage());
            echo '</div>';
        }
        ?>

        <div class="info">
            <h3>Informations de configuration PHP :</h3>
            <ul>
                <li><strong>Fonction mail() disponible :</strong> <?php echo function_exists('mail') ? 'Oui' : 'Non'; ?></li>
                <li><strong>SMTP :</strong> <?php echo ini_get('SMTP') ?: 'Non configuré'; ?></li>
                <li><strong>Port SMTP :</strong> <?php echo ini_get('smtp_port') ?: 'Non configuré'; ?></li>
                <li><strong>Sendmail from :</strong> <?php echo ini_get('sendmail_from') ?: 'Non configuré'; ?></li>
            </ul>
        </div>

        <div class="info">
            <h3>Prochaines étapes :</h3>
            <ol>
                <li>Si l'email n'est pas reçu, vérifiez le dossier <strong>spam/courrier indésirable</strong></li>
                <li>Consultez le fichier <code>CONFIGURATION_EMAIL.md</code> pour configurer SMTP</li>
                <li>Vérifiez les logs d'erreur PHP si nécessaire</li>
                <li>Testez le formulaire de contact sur le site</li>
            </ol>
        </div>

        <p><a href="index.html">← Retour au site</a></p>
    </div>
</body>
</html>

