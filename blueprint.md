# Student Emergency Dashboard

## Overview

This project is a student emergency dashboard that displays critical information for a student, including personal details, emergency contacts, and medical information. The application is designed to be a quick reference in case of an emergency.

## Features

*   **Student Information:** Displays the student's name, class, roll number, and other basic details.
*   **Emergency Contacts:** Lists emergency contacts with their names, relationship, and phone numbers.
*   **Medical Information:** Shows the student's blood group, allergies, and other medical conditions.
*   **Multi-language Support:** The application supports English, Hindi, and Marathi.

## Functionality

*   **Call Functionality:** The "Call" buttons next to the emergency contacts will initiate a phone call to the respective contact.
*   **Location Functionality:**
    *   The "Share Current Location" button will get the user's current location and open a share dialog or display an alert with a Google Maps link.
    *   The "Get Directions" button will open Google Maps with the student's home address as the destination.

## Design

*   **Layout:** The application uses a clean and organized layout to present information clearly.
*   **Styling:** The application uses Tailwind CSS for styling.
*   **Icons:** The application uses icons to visually represent different sections.

## Testing

*   **Framework:** The project is set up with Jest and React Testing Library for unit and component testing.
*   **Configuration:** Jest is configured to work with Next.js and Babel for transpiling code.
*   **Tests:** A test has been written to ensure the main heading of the application renders correctly.
