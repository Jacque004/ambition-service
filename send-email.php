<?php
header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST');
header('Access-Control-Allow-Headers: Content-Type');

// Protection contre les attaques par force brute (limitation simple)
session_start();
if (!isset($_SESSION['email_attempts'])) {
    $_SESSION['email_attempts'] = 0;
    $_SESSION['last_email_time'] = 0;
}

// Limiter à 5 tentatives par minute
$current_time = time();
if ($_SESSION['last_email_time'] > 0 && ($current_time - $_SESSION['last_email_time']) < 60) {
    if ($_SESSION['email_attempts'] >= 5) {
        http_response_code(429);
        echo json_encode(['success' => false, 'message' => 'Trop de tentatives. Veuillez patienter avant de réessayer.']);
        exit;
    }
} else {
    $_SESSION['email_attempts'] = 0;
}

$_SESSION['email_attempts']++;
$_SESSION['last_email_time'] = $current_time;

// Vérifier que la requête est en POST
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Méthode non autorisée']);
    exit;
}

// Récupérer les données JSON
$input = file_get_contents('php://input');
$data = json_decode($input, true);

// Si pas de JSON, récupérer depuis POST
if (!$data) {
    $data = $_POST;
}

// Fonction de nettoyage des données
function cleanInput($data) {
    $data = trim($data);
    $data = stripslashes($data);
    $data = htmlspecialchars($data, ENT_QUOTES, 'UTF-8');
    return $data;
}

// Fonction de validation d'email
function validateEmail($email) {
    return filter_var($email, FILTER_VALIDATE_EMAIL);
}

// Déterminer le type de formulaire
$formType = isset($data['formType']) ? cleanInput($data['formType']) : 'contact';

if ($formType === 'contact') {
    // Validation des champs du formulaire de contact
    $firstName = isset($data['firstName']) ? cleanInput($data['firstName']) : '';
    $lastName = isset($data['lastName']) ? cleanInput($data['lastName']) : '';
    $email = isset($data['email']) ? cleanInput($data['email']) : '';
    $phone = isset($data['phone']) ? cleanInput($data['phone']) : '';
    $service = isset($data['service']) ? cleanInput($data['service']) : '';
    $message = isset($data['message']) ? cleanInput($data['message']) : '';
    
    // Validation
    if (empty($firstName) || empty($lastName) || empty($email) || empty($message)) {
        http_response_code(400);
        echo json_encode(['success' => false, 'message' => 'Tous les champs obligatoires doivent être remplis.']);
        exit;
    }
    
    if (!validateEmail($email)) {
        http_response_code(400);
        echo json_encode(['success' => false, 'message' => 'Adresse email invalide.']);
        exit;
    }
    
    // Noms des services
    $serviceNames = [
        'btp' => 'BTP & Construction',
        'transit' => 'Transit Maritime',
        'savonnerie' => 'Savonnerie',
        'location' => 'Location de Véhicules'
    ];
    
    $serviceName = isset($serviceNames[$service]) ? $serviceNames[$service] : 'Non spécifié';
    
    // Préparer l'email
    $to = 'jacquesloemba@outlook.fr';
    $subject = 'Nouvelle demande de devis - Ambition-service';
    
    // Corps de l'email
    $emailBody = "Nouvelle demande de devis reçue depuis le site Ambition-service\n\n";
    $emailBody .= "=== INFORMATIONS DU CLIENT ===\n";
    $emailBody .= "Prénom: $firstName\n";
    $emailBody .= "Nom: $lastName\n";
    $emailBody .= "Email: $email\n";
    $emailBody .= "Téléphone: " . ($phone ? $phone : 'Non renseigné') . "\n";
    $emailBody .= "Service concerné: $serviceName\n\n";
    $emailBody .= "=== MESSAGE ===\n";
    $emailBody .= "$message\n\n";
    $emailBody .= "---\n";
    $emailBody .= "Email envoyé depuis le formulaire de contact du site Ambition-service\n";
    $emailBody .= "Date: " . date('d/m/Y à H:i:s') . "\n";
    
    // En-têtes de l'email
    $headers = "From: Ambition-service <noreply@ambition-service.com>\r\n";
    $headers .= "Reply-To: $firstName $lastName <$email>\r\n";
    $headers .= "Content-Type: text/plain; charset=UTF-8\r\n";
    $headers .= "X-Mailer: PHP/" . phpversion();
    
    // Envoyer l'email
    $mailSent = mail($to, $subject, $emailBody, $headers);
    
    if ($mailSent) {
        // Envoyer aussi une confirmation au client
        $confirmationSubject = 'Confirmation de votre demande - Ambition-service';
        $confirmationBody = "Bonjour $firstName $lastName,\n\n";
        $confirmationBody .= "Nous avons bien reçu votre demande concernant le service: $serviceName\n\n";
        $confirmationBody .= "Notre équipe va examiner votre demande et vous contactera dans les plus brefs délais.\n\n";
        $confirmationBody .= "Cordialement,\n";
        $confirmationBody .= "L'équipe Ambition-service\n";
        $confirmationBody .= "226 Avenue G.G Félix Éboue, Centre ville, Brazzaville, Congo\n";
        $confirmationBody .= "Email: jacquesloemba@outlook.fr\n";
        
        $confirmationHeaders = "From: Ambition-service <noreply@ambition-service.com>\r\n";
        $confirmationHeaders .= "Content-Type: text/plain; charset=UTF-8\r\n";
        
        mail($email, $confirmationSubject, $confirmationBody, $confirmationHeaders);
        
        echo json_encode([
            'success' => true,
            'message' => 'Votre message a été envoyé avec succès ! Nous vous contacterons bientôt.'
        ]);
    } else {
        http_response_code(500);
        echo json_encode([
            'success' => false,
            'message' => 'Une erreur est survenue lors de l\'envoi. Veuillez réessayer ou nous contacter directement.'
        ]);
    }
    
} elseif ($formType === 'reservation') {
    // Validation des champs du formulaire de réservation
    $customerName = isset($data['customerName']) ? cleanInput($data['customerName']) : '';
    $customerEmail = isset($data['customerEmail']) ? cleanInput($data['customerEmail']) : '';
    $customerPhone = isset($data['customerPhone']) ? cleanInput($data['customerPhone']) : '';
    $vehicleType = isset($data['vehicleType']) ? cleanInput($data['vehicleType']) : '';
    $startDate = isset($data['startDate']) ? cleanInput($data['startDate']) : '';
    $endDate = isset($data['endDate']) ? cleanInput($data['endDate']) : '';
    $startTime = isset($data['startTime']) ? cleanInput($data['startTime']) : '';
    $endTime = isset($data['endTime']) ? cleanInput($data['endTime']) : '';
    $driver = isset($data['driver']) ? cleanInput($data['driver']) : 'no';
    $pickupLocation = isset($data['pickupLocation']) ? cleanInput($data['pickupLocation']) : '';
    $totalPrice = isset($data['totalPrice']) ? cleanInput($data['totalPrice']) : '';
    
    // Validation
    if (empty($customerName) || empty($customerEmail) || empty($customerPhone) || 
        empty($vehicleType) || empty($startDate) || empty($endDate)) {
        http_response_code(400);
        echo json_encode(['success' => false, 'message' => 'Tous les champs obligatoires doivent être remplis.']);
        exit;
    }
    
    if (!validateEmail($customerEmail)) {
        http_response_code(400);
        echo json_encode(['success' => false, 'message' => 'Adresse email invalide.']);
        exit;
    }
    
    // Types de véhicules
    $vehicleTypes = [
        'light' => 'Véhicule léger - 35000 FCFA/jour',
        'utility' => 'Véhicule utilitaire - 50000 FCFA/jour',
        'transport' => 'Véhicule de transport - 120000 FCFA/jour'
    ];
    
    $vehicleTypeName = isset($vehicleTypes[$vehicleType]) ? $vehicleTypes[$vehicleType] : $vehicleType;
    $driverText = $driver === 'yes' ? 'Oui (+20000 FCFA/jour)' : 'Non (Conduite personnelle)';
    
    // Préparer l'email
    $to = 'jacquesloemba@outlook.fr';
    $subject = 'Nouvelle réservation de véhicule - Ambition-service';
    
    // Corps de l'email
    $emailBody = "Nouvelle réservation de véhicule reçue depuis le site Ambition-service\n\n";
    $emailBody .= "=== INFORMATIONS DU CLIENT ===\n";
    $emailBody .= "Nom complet: $customerName\n";
    $emailBody .= "Email: $customerEmail\n";
    $emailBody .= "Téléphone: $customerPhone\n\n";
    $emailBody .= "=== DÉTAILS DE LA RÉSERVATION ===\n";
    $emailBody .= "Type de véhicule: $vehicleTypeName\n";
    $emailBody .= "Date de début: $startDate à $startTime\n";
    $emailBody .= "Date de fin: $endDate à $endTime\n";
    $emailBody .= "Chauffeur requis: $driverText\n";
    $emailBody .= "Lieu de prise en charge: " . ($pickupLocation ? $pickupLocation : 'Non spécifié') . "\n";
    $emailBody .= "Prix total estimé: " . ($totalPrice ? number_format($totalPrice, 0, ',', ' ') . ' FCFA' : 'Non calculé') . "\n\n";
    $emailBody .= "---\n";
    $emailBody .= "Email envoyé depuis le formulaire de réservation du site Ambition-service\n";
    $emailBody .= "Date: " . date('d/m/Y à H:i:s') . "\n";
    
    // En-têtes de l'email
    $headers = "From: Ambition-service <noreply@ambition-service.com>\r\n";
    $headers .= "Reply-To: $customerName <$customerEmail>\r\n";
    $headers .= "Content-Type: text/plain; charset=UTF-8\r\n";
    $headers .= "X-Mailer: PHP/" . phpversion();
    
    // Envoyer l'email
    $mailSent = mail($to, $subject, $emailBody, $headers);
    
    if ($mailSent) {
        // Envoyer aussi une confirmation au client
        $confirmationSubject = 'Confirmation de votre réservation - Ambition-service';
        $confirmationBody = "Bonjour $customerName,\n\n";
        $confirmationBody .= "Nous avons bien reçu votre demande de réservation de véhicule.\n\n";
        $confirmationBody .= "Détails de votre réservation:\n";
        $confirmationBody .= "- Type de véhicule: $vehicleTypeName\n";
        $confirmationBody .= "- Période: Du $startDate à $startTime au $endDate à $endTime\n";
        $confirmationBody .= "- Chauffeur: $driverText\n";
        $confirmationBody .= "- Prix total estimé: " . ($totalPrice ? number_format($totalPrice, 0, ',', ' ') . ' FCFA' : 'Non calculé') . "\n\n";
        $confirmationBody .= "Notre équipe va examiner votre demande et vous contactera dans les plus brefs délais pour finaliser la réservation.\n\n";
        $confirmationBody .= "Cordialement,\n";
        $confirmationBody .= "L'équipe Ambition-service\n";
        $confirmationBody .= "226 Avenue G.G Félix Éboue, Centre ville, Brazzaville, Congo\n";
        $confirmationBody .= "Email: jacquesloemba@outlook.fr\n";
        
        $confirmationHeaders = "From: Ambition-service <noreply@ambition-service.com>\r\n";
        $confirmationHeaders .= "Content-Type: text/plain; charset=UTF-8\r\n";
        
        mail($customerEmail, $confirmationSubject, $confirmationBody, $confirmationHeaders);
        
        echo json_encode([
            'success' => true,
            'message' => 'Réservation confirmée ! Véhicule: ' . $vehicleTypeName . ', Prix total: ' . ($totalPrice ? number_format($totalPrice, 0, ',', ' ') . ' FCFA' : 'Non calculé') . '. Nous vous contacterons pour finaliser.'
        ]);
    } else {
        http_response_code(500);
        echo json_encode([
            'success' => false,
            'message' => 'Une erreur est survenue lors de l\'envoi. Veuillez réessayer ou nous contacter directement.'
        ]);
    }
    
} else {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Type de formulaire non reconnu.']);
}
?>

