---
title: "Encryption, PKI & Access Controls (RBAC/MFA) in ISC"
meta_description: "Master encryption (symmetric vs asymmetric), digital signatures, PKI certificates, and access controls (RBAC, ABAC, MFA) for CPA ISC with clear exam tables."
url: /blog/encryption-pki-access-controls-rbac-mfa-cpa-isc
slug: encryption-pki-access-controls-rbac-mfa-cpa-isc
target_query: "symmetric vs asymmetric encryption pki cpa isc"
last_reviewed: 2026-12-21
canonical: https://www.simplycpa.in/blog/encryption-pki-access-controls-rbac-mfa-cpa-isc
redirects_from: []
draft_type: new
status: draft (not published)
---
# Encryption, PKI & Access Controls (RBAC/MFA) in ISC

**Short answer:** On **CPA ISC**, cryptography and logical access controls protect the **CIA Triad** (Confidentiality, Integrity, Availability). Lock in three exam distinctions:
1. **Symmetric encryption** uses **one shared secret key** (very fast — ideal for encrypting bulk data at rest/in transit like AES-256), whereas **asymmetric encryption (PKI)** uses a **public/private key pair** (slower — ideal for secure key exchange, TLS handshakes, and digital signatures).
2. **Confidentiality vs Digital Signatures:** To encrypt a message for **confidentiality**, lock it with the **RECIPIENT's public key** (only they can unlock it with their private key). To create a **digital signature** (authenticity + integrity + non-repudiation), sign the hash with the **SENDER's private key** (anyone can verify with the sender's public key!).
3. **Access controls:** Combine **MFA** (authentication across two or more distinct factors) with **RBAC** (role-based authorization) and **Least Privilege**.

**On this page**

1. Symmetric vs Asymmetric encryption & Hashing (side-by-side table)
2. Public Key Infrastructure (PKI) & Digital Signatures
3. Authentication: the three MFA factors & SSO
4. Authorization models: RBAC, ABAC, DAC, MAC & Least Privilege
5. Four classic CPA ISC exam traps

## 1. Symmetric vs Asymmetric Encryption vs Hashing

| Feature | Symmetric Encryption | Asymmetric Encryption (PKI) | Cryptographic Hashing |
|---|---|---|---|
| **Keys used** | **1 shared secret key** (same key encrypts & decrypts) | **2 mathematically linked keys** (Public key + Private key) | **0 keys** (one-way math function producing fixed-length digest) |
| **Speed** | **Very fast** (ideal for bulk files, databases, TLS session data) | **Slower** (computationally heavy) | Very fast |
| **Reversible?** | Yes (with shared key) | Yes (with matching key) | **NO — one-way only!** |
| **Primary CIA Goal** | **Confidentiality** | **Confidentiality, Authentication & Non-Repudiation** | **Integrity** (detects even 1-bit tampering!) |
| **Common Algorithms** | **AES (128/256)**, 3DES | **RSA**, ECC (Elliptic Curve) | **SHA-256**, SHA-3 *(avoid MD5/SHA-1 — broken!)* |
| **Main Weakness** | **Key distribution problem** (how to share the secret key safely) | Slower performance for large payloads | Cannot be decrypted to recover original data |

**Real-world hybrid (TLS/HTTPS):** Your browser uses **asymmetric encryption** (RSA/ECC) during the TLS handshake to safely exchange a temporary **symmetric session key** (AES), and then uses fast **symmetric encryption** for the rest of the session!

## 2. Digital Signatures & Public Key Infrastructure (PKI)

A **Digital Signature** proves three things: **Authentication** (who sent it), **Integrity** (it wasn't altered in transit), and **Non-Repudiation** (the sender cannot later deny sending it).

**How a Digital Signature works (4 steps):**
1. Sender runs the document through a **hash function** (e.g., SHA-256) to create a unique **message digest**.
2. Sender encrypts that digest using the **SENDER's PRIVATE key** → this is the **digital signature**.
3. Recipient decrypts the signature using the **SENDER's PUBLIC key** to recover the original hash.
4. Recipient independently hashes the received document and compares the two hashes — if they match, the document is **authentic and unaltered**!

**Role of a Certificate Authority (CA) in PKI:** How does the recipient know the sender's public key really belongs to the sender and not an attacker? A trusted third party — a **Certificate Authority (CA)** — verifies the owner's identity and issues a digitally signed **X.509 Digital Certificate** binding the identity to the public key. Compromised certificates are published on a **Certificate Revocation List (CRL)** or checked live via **OCSP**.

## 3. Authentication: MFA Factors & Single Sign-On (SSO)

Never confuse **Identification** (claiming who you are: username), **Authentication** (proving who you are: password + OTP), and **Authorization** (what you are allowed to do once inside).

**Multi-Factor Authentication (MFA)** requires **at least two DIFFERENT categories** of proof:
1. **Something you KNOW:** Password, PIN, passphrase.
2. **Something you HAVE:** Hardware token, smart card, authenticator app on your phone.
3. **Something you ARE:** Biometrics (fingerprint, facial recognition, retina scan).

*(Exam trap: A password PLUS a secret security question is **NOT MFA** — both are "something you know"!)*

## 4. Authorization Models & Principle of Least Privilege

| Access Control Model | How Permissions Are Assigned | Best Use Case |
|---|---|---|
| **RBAC (Role-Based Access Control)** | Permissions tied to **job roles** (e.g., AP Clerk, Controller); users assigned to roles | **Most common in corporate ERPs** — simplifies onboarding, transfers, and segregation of duties! |
| **ABAC (Attribute-Based Access Control)** | Dynamic rules based on **attributes** (user role + time of day + IP location + data classification) | Cloud-native & **Zero Trust** environments |
| **DAC (Discretionary Access Control)** | Resource **owner** decides who gets access (e.g., sharing a Google Doc or Windows file folder) | Small collaborative teams (higher risk of over-sharing) |
| **MAC (Mandatory Access Control)** | Central security policy assigns strict **clearance labels** (Top Secret, Secret); owners cannot override | Military, defense, and highly classified government systems |

Always enforce **Least Privilege** (grant only the minimum access needed for the job) and **Need-to-Know**, plus periodic **User Access Reviews** and **immediate deprovisioning** upon employee termination!

## 5. Classic CPA ISC Exam Traps

1. **Key direction trap:** Encrypt for privacy = **Recipient's Public Key**. Sign for authenticity = **Sender's Private Key**.
2. **Salted hashing for passwords:** Never store passwords in plaintext OR raw encryption — store them as **salted cryptographic hashes** (adding a unique random "salt" before hashing defeats rainbow-table attacks!).
3. **Data at Rest vs Data in Transit:** **AES-256** protects **data at rest** (databases, laptops, backups); **TLS 1.3** and **IPsec/VPN** protect **data in transit** across networks.

Pair this with [Information Security: CIA Triad](/blog/information-security-confidentiality-integrity-availability) and [IT General Controls (ITGCs)](/blog/it-general-controls-itgcs).

## Frequently asked questions

### Which key is used to create a digital signature versus encrypt a confidential message?

To create a digital signature (proving authenticity, integrity, and non-repudiation), the sender encrypts the document's hash with the sender's private key. To encrypt a message for confidentiality, the sender encrypts it with the recipient's public key.

### Why does HTTPS/TLS use both asymmetric and symmetric encryption?

Asymmetric encryption solves the key-distribution problem by securely exchanging a session key during the initial handshake, while symmetric encryption (such as AES) is vastly faster and handles encrypting the actual bulk session data.

### Is requiring both a password and a security question considered Multi-Factor Authentication (MFA)?

No. Both a password and a security question belong to the same category ('something you know'). True MFA requires factors from at least two different categories: something you know, something you have, or something you are.

### Why is Role-Based Access Control (RBAC) widely used in enterprise ERP systems?

RBAC ties permissions to job roles rather than individual users, making it much easier to enforce least privilege, maintain segregation of duties, and cleanly add, transfer, or revoke user permissions during employee transitions.

## Sources

- [NIST — Special Publication 800-63B: Digital Identity Guidelines (Authentication & MFA)](https://pages.nist.gov/800-63-3/sp800-63b.html)
- [AICPA — Uniform CPA Examination Blueprints (ISC — Security, Confidentiality & Privacy)](https://www.aicpa-cima.com/resources/download/learn-what-is-tested-on-the-cpa-exam)

## FAQPage JSON-LD

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Which key is used to create a digital signature versus encrypt a confidential message?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "To create a digital signature (proving authenticity, integrity, and non-repudiation), the sender encrypts the document's hash with the sender's private key. To encrypt a message for confidentiality, the sender encrypts it with the recipient's public key."
      }
    },
    {
      "@type": "Question",
      "name": "Why does HTTPS/TLS use both asymmetric and symmetric encryption?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Asymmetric encryption solves the key-distribution problem by securely exchanging a session key during the initial handshake, while symmetric encryption (such as AES) is vastly faster and handles encrypting the actual bulk session data."
      }
    },
    {
      "@type": "Question",
      "name": "Is requiring both a password and a security question considered Multi-Factor Authentication (MFA)?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No. Both a password and a security question belong to the same category ('something you know'). True MFA requires factors from at least two different categories: something you know, something you have, or something you are."
      }
    },
    {
      "@type": "Question",
      "name": "Why is Role-Based Access Control (RBAC) widely used in enterprise ERP systems?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "RBAC ties permissions to job roles rather than individual users, making it much easier to enforce least privilege, maintain segregation of duties, and cleanly add, transfer, or revoke user permissions during employee transitions."
      }
    }
  ]
}
</script>
```
