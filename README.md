# SDV-GenFlow: AI-Powered Software Defined Vehicle Dashboard

A professional, enterprise-grade dashboard for real-time EV telemetry monitoring, AI code generation, and automotive compliance auditing. Built with Next.js 16, Tailwind CSS, and modern glassmorphic design principles for the Tata Elxsi hackathon.

## Features

### 📊 Real-Time Telemetry Dashboard
- **Live Vehicle Metrics**: Battery State of Charge, Motor Temperature, Tyre Pressure monitoring
- **Interactive Charts**: Real-time data visualization with Recharts
- **Predictive Alerts**: Proactive warnings for battery depletion and thermal issues
- **System Health Monitoring**: Comprehensive status tracking for all subsystems

### 🤖 AI Code Generation Workbench
- **Natural Language to Code**: Convert requirements directly to C++ code
- **Two-Pane Interface**: Requirements panel + Live code editor
- **Compliance Validation**: Automatic MISRA & ASPICE standard checking
- **AI Hallucination Detection**: Flag suspicious code patterns in generated output
- **Line-Level Issue Highlighting**: Visual feedback for compliance violations

### ✅ Compliance & Audit Dashboard
- **MISRA Compliance Tracking**: Real-time compliance status for automotive standards
- **ASPICE Validation**: Functional safety verification
- **Audit History**: Complete historical tracking of all code validations
- **Detailed Reports**: Line-by-line issue tracking and remediation guidance

### 🔄 OTA Update Management
- **Version Control**: Current and available firmware versions
- **Smart Scheduling**: Configurable download and install windows
- **Update History**: Complete changelog for all releases
- **Automated Updates**: Optional auto-download during off-peak hours

## Architecture

### Technology Stack
- **Framework**: Next.js 16 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4 with custom glassmorphic components
- **UI Components**: shadcn/ui with Radix UI primitives
- **Charts**: Recharts for data visualization
- **Database**: Supabase (PostgreSQL) with Row-Level Security
- **Icons**: Lucide React

### Design System
- **Theme**: Dark glassmorphic with neon cyan/blue accents (#00d9ff, #0ea5e9)
- **Color Palette**: 5-color system optimized for automotive UI
- **Typography**: Geist Sans (headers) + Geist Mono (code)
- **Components**: Custom glass-card design with backdrop blur effects

## Project Structure

```
app/
├── layout.tsx              # Root layout with metadata
├── page.tsx               # Main dashboard router
└── globals.css            # Dark theme & glassmorphic styles

components/
└── dashboard/
    ├── layout.tsx         # Dashboard container
    ├── header.tsx         # Page header with status
    ├── sidebar.tsx        # Navigation sidebar
    ├── pages/
    │   ├── overview.tsx   # Telemetry dashboard
    │   ├── codegen.tsx    # Code generation workbench
    │   ├── compliance.tsx # Compliance audit dashboard
    │   └── ota.tsx        # OTA update manager
    ├── telemetry/
    │   ├── cards.tsx      # KPI metric cards
    │   ├── chart.tsx      # Real-time line chart
    │   ├── alerts.tsx     # Predictive alerts panel
    │   └── system-status.tsx
    └── codegen/
        ├── workbench.tsx  # Main code-gen interface
        ├── requirements.tsx
        ├── editor.tsx     # Code display
        └── compliance.tsx # Issue tracking

scripts/
└── 001_create_sdv_tables.sql  # Database schema
```

## Getting Started

### Installation

```bash
# Clone or download the project
cd sdv-genflow

# Install dependencies
pnpm install

# Set up environment variables
cp .env.example .env.local
# Add your Supabase credentials

# Run development server
pnpm dev
```

### Database Setup

Run the migration to create required tables:

```bash
# Execute via Supabase dashboard or CLI
psql -d your_db < scripts/001_create_sdv_tables.sql
```

Tables created:
- `telemetry_logs`: Real-time vehicle telemetry data
- `compliance_reports`: Code validation results
- `ai_code_generations`: Generated code history

## Features in Detail

### Dashboard Overview
The main dashboard displays real-time vehicle telemetry with:
- 4 key metric cards with status indicators
- Live dual-axis chart (Battery SoC + Motor Temperature)
- Predictive alert system
- System health status monitoring

### Code Generation
AI-powered C++ code generation for automotive applications:
- Natural language requirements input
- Real-time code generation
- Automatic compliance validation
- MISRA/ASPICE standard checking
- Hallucination detection

### Compliance Auditing
Track and manage automotive standards compliance:
- MISRA C compliance verification
- ASPICE (Automotive SPICE) validation
- Detailed audit history with timestamps
- Line-level issue tracking

### OTA Updates
Manage firmware updates with precision:
- Available and installed version tracking
- Smart scheduling options
- Changelog for each release
- Auto-update configuration

## Design Highlights

### Glassmorphic UI
- Frosted glass effect with backdrop blur
- Neon blue accent colors for vibrancy
- Dark gradient background (0a0e1a → 1a1f3a)
- Smooth transitions and hover effects

### Responsive Design
- Mobile-first approach
- Adaptive layouts for tablets and desktops
- Flexible grid systems
- Touch-friendly interactions

### Accessibility
- Semantic HTML structure
- ARIA labels and roles
- Keyboard navigation support
- High contrast text colors

## Performance Optimizations

- Client-side data fetching with SWR patterns
- Real-time updates via Supabase subscriptions
- Efficient re-rendering with React hooks
- Optimized chart rendering with Recharts
- CSS-in-JS with Tailwind utilities

## Security

- Row-Level Security (RLS) policies in Supabase
- SQL injection prevention with parameterized queries
- Secure session management
- Input validation and sanitization

## Customization

### Theme Customization
Edit `/app/globals.css` to modify:
- Color tokens (primary, secondary, accent)
- Glassmorphic backdrop blur effects
- Neon glow intensity
- Border and shadow effects

### Adding New Pages
1. Create component in `components/dashboard/pages/`
2. Add router case in `app/page.tsx`
3. Update sidebar navigation items
4. Add to type definitions

## Future Enhancements

- [ ] Real-time WebSocket updates from vehicle
- [ ] Advanced analytics and predictive analytics
- [ ] AI model fine-tuning interface
- [ ] Multi-vehicle fleet management
- [ ] Integration with vehicle CAN bus
- [ ] Mobile app companion
- [ ] Advanced reporting and exports

## License

Built for Tata Elxsi Hackathon 2024 - Professional EV Platform

## Support

For issues or questions, please refer to the project documentation or contact the development team.
