from flask import Flask, request, jsonify
from flask_cors import CORS
import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
import os
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

app = Flask(__name__)
CORS(app)

# SMTP Configuration
SMTP_HOST = os.getenv('SMTP_HOST', 'smtp.zoho.com')
SMTP_PORT = int(os.getenv('SMTP_PORT', 587))
SMTP_USER = os.getenv('SMTP_USER')
SMTP_PASS = os.getenv('SMTP_PASS')
SMTP_USE_SSL = os.getenv('SMTP_USE_SSL', '').lower() in ('1', 'true', 'yes')
SMTP_TIMEOUT = int(os.getenv('SMTP_TIMEOUT', 30))
EMAIL_FROM = os.getenv('EMAIL_FROM', SMTP_USER)
EMAIL_TO = os.getenv('EMAIL_TO', SMTP_USER)

@app.route('/api/health', methods=['GET'])
def health_check():
    return jsonify({'status': 'ok', 'message': 'Server is running'}), 200

@app.route('/api/contact', methods=['POST'])
def send_contact_email():
    try:
        data = request.get_json()
        
        # Validate required fields
        name = data.get('name', '').strip()
        email = data.get('email', '').strip()
        phone = data.get('phone', '').strip()
        message = data.get('message', '').strip()
        
        if not name or not email or not message:
            return jsonify({
                'success': False,
                'error': 'Name, email, and message are required'
            }), 400
        
        # Optional vehicle fields
        make = data.get('make', '').strip()
        model = data.get('model', '').strip()
        year = data.get('year', '').strip()
        vin = data.get('vin', '').strip()
        vehicle_summary = ' '.join(p for p in (year, make, model) if p).strip()
        has_vehicle = bool(vehicle_summary or vin)
        
        # Create email message
        msg = MIMEMultipart('alternative')
        subject = f'New Contact Form Submission from {name}'
        if has_vehicle:
            subject += f' ({vehicle_summary})'
        msg['Subject'] = subject
        msg['From'] = EMAIL_FROM
        msg['To'] = EMAIL_TO
        # Set Reply-To to the submitter's email so replies go directly to them
        msg['Reply-To'] = email
        
        # Vehicle info block (only included when provided)
        vehicle_block_text = ''
        vehicle_block_html = ''
        if has_vehicle:
            vehicle_lines = []
            if vehicle_summary:
                vehicle_lines.append(f'Vehicle: {vehicle_summary}')
            if vin:
                vehicle_lines.append(f'VIN: {vin}')
            vehicle_block_text = '\n' + '\n'.join(vehicle_lines) + '\n'
            if vehicle_summary:
                vehicle_block_html += f'<p><strong>Vehicle:</strong> {vehicle_summary}</p>'
            if vin:
                vehicle_block_html += f'<p><strong>VIN:</strong> {vin}</p>'
        
        # Plain text version
        text_content = f"""
New Contact Form Submission

Name: {name}
Email: {email}
Phone: {phone if phone else 'Not provided'}{vehicle_block_text}
Message:
{message}

---
This email was sent from the Mavi Collision Center website contact form.
        """
        
        # HTML version
        html_content = f"""
        <html>
            <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
                <h2 style="color: #1CA0F1;">New Contact Form Submission</h2>
                <p><strong>Name:</strong> {name}</p>
                <p><strong>Email:</strong> {email}</p>
                <p><strong>Phone:</strong> {phone if phone else 'Not provided'}</p>
                {vehicle_block_html}
                <p><strong>Message:</strong></p>
                <p style="background-color: #f8f9fa; padding: 15px; border-left: 4px solid #1CA0F1;">
                    {message.replace(chr(10), '<br>')}
                </p>
                <hr style="border: none; border-top: 1px solid #ddd; margin: 20px 0;">
                <p style="color: #666; font-size: 12px;">
                    <em>This email was sent from the Mavi Collision Center website contact form.</em>
                </p>
            </body>
        </html>
        """
        
        # Attach both versions
        part1 = MIMEText(text_content, 'plain')
        part2 = MIMEText(html_content, 'html')
        msg.attach(part1)
        msg.attach(part2)
        
        # Send email via SMTP
        # Use SMTP_SSL for port 465, STARTTLS for port 587; timeout prevents hung workers
        server = (
            smtplib.SMTP_SSL(SMTP_HOST, SMTP_PORT, timeout=SMTP_TIMEOUT)
            if SMTP_USE_SSL
            else smtplib.SMTP(SMTP_HOST, SMTP_PORT, timeout=SMTP_TIMEOUT)
        )
        try:
            if not SMTP_USE_SSL:
                server.ehlo()
                server.starttls()
            server.login(SMTP_USER, SMTP_PASS)
            server.send_message(msg)
        finally:
            server.quit()
        
        print(f'Email sent successfully from {email}')
        
        return jsonify({
            'success': True,
            'message': 'Email sent successfully'
        }), 200
        
    except Exception as e:
        print(f'Error sending email: {str(e)}')
        return jsonify({
            'success': False,
            'error': 'Failed to send email. Please try again later.'
        }), 500

if __name__ == '__main__':
    port = int(os.getenv('PORT', 5000))
    app.run(host='0.0.0.0', port=port, debug=False)
