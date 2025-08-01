import React from 'react';
import FacebookIcon from '../assets/akar-icons_facebook-fill.png';
import TelegramIcon from '../assets/akar-icons_telegram-fill.png';
import WhatsAppIcon from '../assets/dashicons_whatsapp.png';
import EmailIcon from '../assets/ic_baseline-email.png';
import InstagramIcon from '../assets/ph_instagram-logo-fill.png';

const Footer = () => {
  return (
    <footer>
      <h3>Связаться со мной</h3>
      <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', marginTop: '20px' }}>
        <img src={FacebookIcon} alt="Facebook" style={{ width: '30px' }} />
        <img src={InstagramIcon} alt="Instagram" style={{ width: '30px' }} />
        <img src={TelegramIcon} alt="Telegram" style={{ width: '30px' }} />
        <img src={EmailIcon} alt="Email" style={{ width: '30px' }} />
        <img src={WhatsAppIcon} alt="WhatsApp" style={{ width: '30px' }} />
      </div>
    </footer>
  );
};

export default Footer;