# **App Name**: CertiTrust

## Core Features:

- University Authentication: Secure university login via Email + Password + OTP (Email or Phone) using Firebase Authentication.
- Certificate Upload: Manual and bulk upload of certificates with input validation and preview.
- Unique Certificate ID Generation: Automatically generate a unique Certificate ID for each uploaded certificate.
- QR Code Generation: Auto-generate QR code for each certificate using Firebase Functions, embedding in downloadable PDF and printable certificate view. Store QR code image in Firebase Storage.
- Certificate Verification: Public verification page with QR Code scan and manual Certificate ID entry, displaying certificate validity status and masked details.
- Data Encryption: Encryption of sensitive student details (name, roll number, marks) to ensure data privacy.
- Activity Logging: Log all certificate verification attempts to monitor access and potential misuse.

## Style Guidelines:

- Primary color: Cream white (#FFF8F0) for backgrounds, cards, and forms to create a clean and trustworthy look.
- Secondary color: Shades of orange (#FF8C00, #FFA500, #FFB347) for buttons, highlights, and icons to emphasize actions.
- Accent color: Dark Orange / Amber (#E67E22) for hover states and alerts, providing clear feedback.
- Body and headline font: 'Inter', a grotesque-style sans-serif with a modern, machined, objective, neutral look; suitable for headlines or body text.
- Use minimalist icons in shades of orange to represent actions and certificate status.
- Fully responsive design with clean, uncluttered layouts using cream white as the dominant background color.
- Minimal and smooth hover effects using shades of orange for a professional and polished feel.