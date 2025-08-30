'use client';
import React from 'react';
import UseClient from './useClient';

export default function Home() {
  return (
    <>
      <UseClient />
      <div className="language-selector">
          <button className="lang-btn active" data-lang="hi">हिंदी</button>
          <button className="lang-btn" data-lang="en">English</button>
          <button className="lang-btn" data-lang="mr">मराठी</button>
      </div>

      <div className="container">
          <div className="header">
              <div className="emergency-badge">🚨 EMERGENCY CONTACT INFO</div>
              <div className="student-photo"></div>
              <h1 id="student-name">आर्यन शर्मा</h1>
              <p id="class-info">कक्षा: 8वीं - A | रोल नं: 25</p>
          </div>
          
          <div className="main-content">
              <div className="info-grid">
                  
                  <div className="info-section">
                      <div className="section-title">
                          <div className="section-icon">👤</div>
                          <span id="basic-info-title">बुनियादी जानकारी</span>
                      </div>
                      <div className="info-item">
                          <span className="info-label" id="student-name-label">छात्र का नाम:</span>
                          <span className="info-value">आर्यन शर्मा</span>
                      </div>
                      <div className="info-item">
                          <span className="info-label" id="father-name-label">पिता का नाम:</span>
                          <span className="info-value">राजेश शर्मा</span>
                      </div>
                      <div className="info-item">
                          <span className="info-label" id="mother-name-label">माता का नाम:</span>
                          <span className="info-value">प्रिया शर्मा</span>
                      </div>
                      <div className="info-item">
                          <span className="info-label" id="blood-group-label">रक्त समूह:</span>
                          <span className="info-value"><span className="blood-group">O+</span></span>
                      </div>
                      <div className="info-item">
                          <span className="info-label" id="age-label">उम्र:</span>
                          <span className="info-value">13 साल</span>
                      </div>
                  </div>

                  
                  <div className="info-section">
                      <div className="section-title">
                          <div className="section-icon">🏫</div>
                          <span id="school-info-title">स्कूल की जानकारी</span>
                      </div>
                      <div className="info-item">
                          <span className="info-label" id="school-name-label">स्कूल का नाम:</span>
                          <span className="info-value">दिल्ली पब्लिक स्कूल</span>
                      </div>
                      <div className="info-item">
                          <span className="info-label" id="class-section-label">कक्षा व शाखा:</span>
                          <span className="info-value">8वीं - A</span>
                      </div>
                      <div className="info-item">
                          <span className="info-label" id="roll-number-label">रोल नंबर:</span>
                          <span className="info-value">25</span>
                      </div>
                      <div className="info-item">
                          <span className="info-label" id="school-contact-label">स्कूल संपर्क:</span>
                          <span className="info-value contact-number">011-2567-8900</span>
                      </div>
                      <div className="info-item">
                          <span className="info-label" id="teacher-name-label">क्लास टीचर:</span>
                          <span className="info-value">श्रीमती अनिता वर्मा</span>
                      </div>
                  </div>

                  
                  <div className="info-section emergency-contacts">
                      <div className="section-title">
                          <div className="section-icon">📞</div>
                          <span id="emergency-contacts-title">आपातकालीन संपर्क</span>
                      </div>
                      <div className="contact-item">
                          <div className="contact-name" id="father-contact">पिता - राजेश शर्मा</div>
                          <div className="contact-number">
                              +91 98765-43210 
                              <button className="call-button" >📞 कॉल करें</button>
                          </div>
                      </div>
                      <div className="contact-item">
                          <div className="contact-name" id="mother-contact">माता - प्रिया शर्मा</div>
                          <div className="contact-number">
                              +91 98765-43211 
                              <button className="call-button" >📞 कॉल करें</button>
                          </div>
                      </div>
                      <div className="contact-item">
                          <div className="contact-name" id="guardian-contact">अभिभावक - दादा जी</div>
                          <div className="contact-number">
                              +91 98765-43212 
                              <button className="call-button" >📞 कॉल करें</button>
                          </div>
                      </div>
                  </div>

                  
                  <div className="info-section">
                      <div className="section-title">
                          <div className="section-icon">⚕️</div>
                          <span id="medical-info-title">चिकित्सा जानकारी</span>
                      </div>
                      <div className="medical-alert">
                          <h4 id="allergies-title">🚨 एलर्जी की जानकारी:</h4>
                          <div className="medical-list" id="allergies-list">मूंगफली, धूल, पराग कण</div>
                      </div>
                      <div className="info-item">
                          <span className="info-label" id="medical-conditions-label">स्वास्थ्य स्थिति:</span>
                          <span className="info-value">दमा (हल्का)</span>
                      </div>
                      <div className="info-item">
                          <span className="info-label" id="medications-label">नियमित दवाएं:</span>
                          <span className="info-value">इन्हेलर (आपातकाल में)</span>
                      </div>
                      <div className="info-item">
                          <span className="info-label" id="doctor-contact-label">पारिवारिक डॉक्टर:</span>
                          <span className="info-value contact-number">डॉ. सुमित्रा (+91 98765-43213)</span>
                      </div>
                  </div>

                  <div className="info-section location-section">
                      <div className="section-title">
                          <div className="section-icon">📍</div>
                          <span id="location-title">स्थान व अतिरिक्त जानकारी</span>
                      </div>
                      <div className="info-item">
                          <span className="info-label" id="address-label">पता:</span>
                          <span className="info-value">123, मॉडल टाउन, दिल्ली - 110009</span>
                      </div>
                      <div className="info-item">
                          <span className="info-label" id="transport-label">परिवहन:</span>
                          <span className="info-value">स्कूल बस - रूट नं. 5</span>
                      </div>
                      <button className="location-btn" id="share-location-btn">📍 Current Location Share करें</button>
                      <button className="location-btn" id="get-directions-btn">🗺️ घर का रास्ता दिखाएं</button>
                  </div>
              </div>
          </div>
          
          <div className="timestamp" id="timestamp">
              Last Updated: 30 Aug 2025, 10:30 AM | QR Generated by SafeKid Solutions
          </div>
      </div>
    </>
  );
}
