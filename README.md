# Medical Referral System

A comprehensive web application for healthcare institutions to manage patient referrals digitally, eliminating the need for physical documents.

## Features

- **Digital Patient Referrals**: Create and manage patient referrals with unique IDs
- **Hospital-to-Hospital Communication**: Seamless referral process between healthcare institutions
- **Patient Lookup**: Quick access to patient information using referral IDs
- **Status Tracking**: Real-time updates on referral status (pending, accepted, completed, cancelled)
- **Comprehensive Patient Data**: Complete medical history, vital signs, and treatment information
- **Data Export**: Export referral data for backup and reporting
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Real-time Statistics**: Dashboard with key metrics and recent referrals

## Technology Stack

- **Frontend**: React 18 with TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Build Tool**: Vite
- **Storage**: Local Storage (for demo purposes)

## Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation

1. Clone or download this repository
2. Navigate to the project directory
3. Install dependencies:
   ```bash
   npm install
   ```

### Development

Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Building for Production

Create a production build:
```bash
npm run build
```

The built files will be in the `dist` directory.

## Usage

### Creating a Referral

1. Navigate to "New Referral" in the navigation
2. Fill in patient information, medical details, and referral information
3. Submit the form to generate a unique referral ID
4. Share the referral ID with the receiving hospital

### Looking Up a Patient

1. Go to "Patient Lookup"
2. Enter the referral ID
3. View complete patient information and medical history
4. Update referral status as needed

### Managing Referrals

1. Use "All Referrals" to view and filter all referrals
2. Search by patient name, referral ID, or medical condition
3. Filter by status, urgency level, or date
4. Export data for reporting purposes

## Project Structure

```
src/
├── components/          # React components
│   ├── Dashboard.tsx    # Main dashboard with statistics
│   ├── Navigation.tsx   # Navigation bar
│   ├── ReferralForm.tsx # Form for creating referrals
│   ├── PatientLookup.tsx # Patient search and details
│   └── ReferralsList.tsx # List and filter referrals
├── types/
│   └── index.ts         # TypeScript type definitions
├── utils/
│   ├── idGenerator.ts   # Unique ID generation utilities
│   └── storage.ts       # Local storage management
├── App.tsx              # Main application component
├── main.tsx             # Application entry point
└── index.css            # Global styles
```

## Key Features Explained

### Unique ID Generation

The system generates unique referral IDs using:
- Current timestamp
- Random alphanumeric characters
- Year prefix for easy identification
- Format: `MED24XXXXXXXXXX`

### Data Storage

Currently uses browser localStorage for demo purposes. For production:
- Replace with secure database (PostgreSQL, MySQL)
- Implement proper backend API
- Add user authentication and authorization
- Ensure HIPAA compliance

### Security Considerations

For production deployment, implement:
- User authentication and role-based access
- Data encryption for sensitive medical information
- Secure API endpoints
- Audit logging for compliance
- HIPAA-compliant data handling

## Customization

### Adding New Fields

1. Update the `PatientReferral` interface in `src/types/index.ts`
2. Add form fields in `src/components/ReferralForm.tsx`
3. Update display components as needed

### Styling Changes

- Modify Tailwind classes in components
- Update `tailwind.config.js` for custom themes
- Add custom CSS in `src/index.css`

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is for educational and demonstration purposes. For production use, ensure compliance with healthcare regulations and data protection laws.

## Support

For questions or support, please refer to the documentation or create an issue in the repository.

---

**Note**: This is a demonstration application. For production use in healthcare environments, additional security measures, compliance features, and backend infrastructure are required.