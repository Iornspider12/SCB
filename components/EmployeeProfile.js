import React, { useState } from 'react';
import './EmployeeProfile.css';

// Import company images and icons
import dotheRightThing from './DotheRightThing.png';
import neverSettle from './NeverSettle.png';
import betterTogether from './BetterTogether.png';
import profileIcon from './Profile_Icon.png';
import scbLogo from './SCBlogo.png';

const EmployeeProfile = () => {
  // State management for different features
  const [isEditing, setIsEditing] = useState(false);
  const [isSecurityOpen, setIsSecurityOpen] = useState(false);
  
  // Password fields state
  const [passwords, setPasswords] = useState({
    current: '',
    new: '',
    confirm: ''
  });
  
  // Contact information state
  const [contactInfo, setContactInfo] = useState({
    email: 'employee@sc.com',
    phone: '1234567890'
  });

  // Profile picture state
  const [profileImage, setProfileImage] = useState(null);

  // Employee data - this would normally come from an API
  const employeeData = {
    name: 'Employee Name',
    employeeId: '000000',
    department: 'Finance',
    role: 'Financial Analyst',
    email: 'employee@sc.com',
    phone: '1234567890',
    profileImage: profileImage
  };

  // Toggle edit mode on/off
  const toggleEdit = () => {
    setIsEditing(!isEditing);
  };

  // Toggle security panel open/closed
  const toggleSecurity = () => {
    setIsSecurityOpen(!isSecurityOpen);
  };

  // Handle password field changes
  const handlePasswordChange = (field, value) => {
    setPasswords(prev => ({
      ...prev,
      [field]: value
    }));
  };

  // Handle contact information changes
  const handleContactChange = (field, value) => {
    setContactInfo(prev => ({
      ...prev,
      [field]: value
    }));
  };

  // Submit password change with validation
  const handlePasswordSubmit = () => {
    // Check if new passwords match
    if (passwords.new !== passwords.confirm) {
      alert('New passwords do not match!');
      return;
    }
    
    // Check password length
    if (passwords.new.length < 6) {
      alert('Password must be at least 6 characters long!');
      return;
    }
    
    // Here you would typically make an API call to update the password
    alert('Password updated successfully!');
    
    // Clear password fields after successful update
    setPasswords({ current: '', new: '', confirm: '' });
  };

  // Submit contact information changes
  const handleContactSubmit = () => {
    // Here you would typically make an API call to update contact info
    alert('Contact information updated successfully!');
    setIsEditing(false);
  };

  // Handle profile close with confirmation
  const handleClose = () => {
    if (window.confirm('Are you sure you want to close this profile?')) {
      // Here you would typically navigate away or close the modal
      alert('Profile closed');
    }
  };

  // Download employee profile as text file
  const handleDownload = () => {
    // Create profile content for download
    const profileContent = `Employee Profile\n\nName: ${employeeData.name}\nID: ${employeeData.employeeId}\nDepartment: ${employeeData.department}\nRole: ${employeeData.role}\nEmail: ${contactInfo.email}\nPhone: ${contactInfo.phone}`;
    
    // Create downloadable file
    const blob = new Blob([profileContent], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    
    // Trigger download
    const downloadLink = document.createElement('a');
    downloadLink.href = url;
    downloadLink.download = 'employee-profile.txt';
    downloadLink.click();
    
    // Clean up
    window.URL.revokeObjectURL(url);
  };

  // Handle profile picture upload
  const handleProfileImageChange = (event) => {
    const selectedFile = event.target.files[0];
    
    if (selectedFile) {
      const fileReader = new FileReader();
      
      fileReader.onloadend = () => {
        setProfileImage(fileReader.result);
        // Here you would typically make an API call to update the profile image
        alert('Profile image updated successfully!');
        setIsEditing(false); // Close editing mode after image update
      };
      
      fileReader.readAsDataURL(selectedFile);
    }
  };

  return (
    <div className="employee-profile-container">
      {/* Close Button - Top Right */}
      <button className="close-btn" onClick={handleClose}>
        <span>×</span>
      </button>

      <div className="profile-layout">
        {/* Left Side - Employee Profile Card */}
        <div className="profile-card">
          {/* Profile Header with Picture and Name */}
          <div className="profile-header">
            <div className="profile-avatar-section">
              {/* Profile Picture - Editable when in edit mode */}
              <div className="profile-avatar">
                {isEditing ? (
                  <div className="avatar-edit-container">
                    <img 
                      src={profileImage || profileIcon} 
                      alt="Profile" 
                      className="avatar-image"
                    />
                    {/* Camera icon overlay for editing */}
                    <div className="avatar-edit-overlay">
                      <label htmlFor="profile-image-input" className="avatar-edit-label">
                        <span>📷</span>
                      </label>
                      <input
                        id="profile-image-input"
                        type="file"
                        accept="image/*"
                        onChange={handleProfileImageChange}
                        style={{ display: 'none' }}
                      />
                    </div>
                  </div>
                ) : (
                  <img 
                    src={profileImage || profileIcon} 
                    alt="Profile" 
                    className="avatar-image"
                  />
                )}
              </div>
              
              {/* Employee Name with Company Logo */}
              <div className="profile-name">
                {employeeData.name}
                <img src={scbLogo} alt="SCB Logo" className="scb-logo" />
              </div>
            </div>
          </div>

          {/* Employee Details Section */}
          <div className="profile-details">
            <div className="details-box">
              <h3>Details</h3>
              <div className="detail-item">
                <span>Employee Id: {employeeData.employeeId}</span>
              </div>
              <div className="detail-item">
                <span>Employee Department: {employeeData.department}</span>
              </div>
              <div className="detail-item">
                <span>Employee Role: {employeeData.role}</span>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="profile-actions">
            <button className="btn btn-primary" onClick={toggleEdit}>
              {isEditing ? 'Save Changes' : 'Edit Profile'}
            </button>
            <button className="btn btn-secondary" onClick={handleDownload}>
              Download Profile
            </button>
          </div>
        </div>

        {/* Right Side - Information Panels */}
        <div className="right-section">
          {/* Contact Details Panel */}
          <div className="info-panel contact-panel">
            <div className="panel-header blue-header">
              <h3>Contact Details</h3>
            </div>
            <div className="panel-content open">
              <div className="contact-info">
                {/* Email - Read Only */}
                <div className="contact-item">
                  <label>Mail Id:</label>
                  <div className="contact-value">{contactInfo.email}</div>
                </div>
                
                {/* Phone - Editable */}
                <div className="contact-item">
                  <label>Phone No:</label>
                  {isEditing ? (
                    <input
                      type="tel"
                      value={contactInfo.phone}
                      onChange={(e) => handleContactChange('phone', e.target.value)}
                      placeholder="Enter phone number"
                      className="contact-input"
                    />
                  ) : (
                    <div className="contact-value">{contactInfo.phone}</div>
                  )}
                </div>
              </div>
              
              {/* Save Button - Only shown when editing */}
              {isEditing && (
                <div className="contact-actions">
                  <button className="btn btn-primary contact-save-btn" onClick={handleContactSubmit}>
                    Save Contact Info
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Security Controls Panel - Collapsible */}
          <div className="info-panel security-panel">
            <div className="panel-header green-header" onClick={toggleSecurity}>
              <h3>Security Controls</h3>
              <div className={`dropdown-arrow ${isSecurityOpen ? 'open' : ''}`}>▼</div>
            </div>
            <div className={`panel-content ${isSecurityOpen ? 'open' : ''}`}>
              <div className="password-section">
                <h4>Password Change</h4>
                <div className="password-fields">
                  {/* Current Password */}
                  <div className="field-group">
                    <label>Current Password:</label>
                    <input 
                      type="password" 
                      placeholder="Enter current password"
                      value={passwords.current}
                      onChange={(e) => handlePasswordChange('current', e.target.value)}
                    />
                  </div>
                  
                  {/* New Password */}
                  <div className="field-group">
                    <label>New Password:</label>
                    <input 
                      type="password" 
                      placeholder="Enter new password"
                      value={passwords.new}
                      onChange={(e) => handlePasswordChange('new', e.target.value)}
                    />
                  </div>
                  
                  {/* Confirm New Password */}
                  <div className="field-group">
                    <label>Re-enter New Password:</label>
                    <input 
                      type="password" 
                      placeholder="Re-enter new password"
                      value={passwords.confirm}
                      onChange={(e) => handlePasswordChange('confirm', e.target.value)}
                    />
                  </div>
                  
                  {/* Update Password Button */}
                  <button className="btn btn-primary password-submit-btn" onClick={handlePasswordSubmit}>
                    Update Password
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Company Values Section - Three Images with Labels */}
          <div className="images-section">
            {/* First Value */}
            <div className="image-item">
              <div className="image-placeholder">
                <img src={dotheRightThing} alt="Do the right thing" className="png-image" />
              </div>
              <div className="image-label"><strong>Do the right thing</strong></div>
            </div>
            
            {/* Second Value */}
            <div className="image-item">
              <div className="image-placeholder">
                <img src={neverSettle} alt="Never settle" className="png-image" />
              </div>
              <div className="image-label"><strong>Never settle</strong></div>
            </div>
            
            {/* Third Value */}
            <div className="image-item">
              <div className="image-placeholder">
                <img src={betterTogether} alt="Better together" className="png-image" />
              </div>
              <div className="image-label"><strong>Better together</strong></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployeeProfile;

