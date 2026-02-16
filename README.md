# Credence - The Integrated Knowledge Trust Platform

![Credence Logo](https://credence-landing.manus.space/credence-logo.png)

**Credence** redefines how knowledge is acquired, verified, communicated, and professionally recognized. A unified ecosystem where every achievement is verifiable, every piece of knowledge is quality-controlled, and every professional connection is built on authenticated expertise.

## 🎯 Platform Overview

Credence is a blockchain-enabled education platform that bridges the gap between learners, educators, institutions, and employers through:

- **Verifiable Credentials**: Blockchain-based certificates that prove learning achievements
- **AI-Powered Vetting**: Intelligent course quality assessment and accreditation
- **Dual Payment System**: USD and CRD (Credence Token) payment options
- **Professional Portfolios**: Shareable learner profiles with verified credentials
- **Institutional Integration**: Support for universities and training organizations
- **Employer Verification**: Easy credential verification for hiring teams

## 🏗️ Architecture

### Tech Stack

**Frontend:**
- React 19 with TypeScript
- Tailwind CSS 4 for styling
- Wouter for routing
- tRPC for type-safe API calls
- Vite for fast development

**Backend:**
- Express.js server
- tRPC for RPC procedures
- Drizzle ORM for database management
- MySQL/TiDB database
- Manus OAuth for authentication

**Blockchain:**
- Solidity smart contracts
- Hardhat for development and deployment
- Polygon Mumbai testnet for credentials

**Testing:**
- Vitest for unit tests
- 32+ passing tests covering all features

### Project Structure

```
credence_landing/
├── client/                      # React frontend
│   ├── src/
│   │   ├── pages/              # Page components
│   │   │   ├── Home.tsx        # Landing page
│   │   │   ├── Courses.tsx     # Course discovery with filtering
│   │   │   ├── UserProfile.tsx # User profile with credentials
│   │   │   ├── Dashboard.tsx   # Multi-role dashboard
│   │   │   ├── Credentials.tsx # Credential verification
│   │   │   └── ...
│   │   ├── components/         # Reusable UI components
│   │   ├── lib/               # Utilities (tRPC client, etc.)
│   │   └── index.css          # Global styles
│   └── public/                # Static assets
├── server/                     # Express backend
│   ├── routers.ts            # tRPC procedures
│   ├── routers/              # Feature-specific routers
│   ├── db.ts                 # Database queries
│   ├── storage.ts            # S3 file storage
│   ├── stripePaymentProcessor.ts  # Payment handling
│   ├── aiVetting.ts          # AI course vetting
│   ├── ipfsService.ts        # IPFS integration
│   └── _core/                # Framework core
├── contracts/                # Smart contracts
│   └── CredentialRegistry.sol # Blockchain credentials
├── drizzle/                  # Database schema & migrations
├── scripts/                  # Deployment scripts
└── tests/                    # Test suites
```

## 🚀 Getting Started

### Prerequisites

- Node.js 22.13.0+
- pnpm 8.0+
- Git
- Stripe account (for payment processing)
- Polygon Mumbai testnet RPC endpoint

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/musanzimakwe-ux/Credence-Repo.git
   cd Credence-Repo
   ```

2. **Install dependencies:**
   ```bash
   pnpm install
   ```

3. **Set up environment variables:**
   ```bash
   cp .env.example .env.local
   ```
   
   Configure the following:
   - `DATABASE_URL`: MySQL/TiDB connection string
   - `STRIPE_SECRET_KEY`: Stripe API key
   - `VITE_STRIPE_PUBLISHABLE_KEY`: Stripe publishable key
   - `POLYGON_RPC_URL`: Polygon Mumbai RPC endpoint
   - `PRIVATE_KEY`: Wallet private key for smart contract deployment

4. **Initialize the database:**
   ```bash
   pnpm db:push
   ```

5. **Start the development server:**
   ```bash
   pnpm dev
   ```

   The application will be available at `http://localhost:3000`

## 📚 Features

### For Learners
- ✅ Browse and discover courses with advanced filtering
- ✅ Filter by category, difficulty level, and field
- ✅ Real-time search with autocomplete suggestions
- ✅ Enroll in courses with USD or CRD payment
- ✅ Track learning progress and course completion
- ✅ View earned blockchain-verified credentials
- ✅ Build professional portfolio with shareable URL
- ✅ Portfolio visibility settings (public/private/shared)

### For Course Creators
- ✅ Create and publish courses
- ✅ Advanced course creation with metadata
- ✅ Track course vetting progress
- ✅ Monitor enrollment and revenue
- ✅ Manage course content and structure

### For Institutions
- ✅ Institutional dashboard for degree programs
- ✅ Manage multiple courses and programs
- ✅ Track institutional accreditation status
- ✅ Monitor learner progress across programs

### For Reviewers
- ✅ Review and vet courses
- ✅ Submit quality assessments
- ✅ Earn CRD tokens for reviews
- ✅ Track review history and impact

### For Employers
- ✅ Verify learner credentials
- ✅ Search verified professionals
- ✅ Access credential authenticity proof
- ✅ Build hiring pipelines

## 🔐 Security Features

- **OAuth Authentication**: Secure Manus OAuth integration
- **Blockchain Verification**: Immutable credential records on Polygon
- **Type Safety**: Full TypeScript coverage
- **SQL Injection Prevention**: Drizzle ORM parameterized queries
- **CORS Protection**: Configured CORS headers
- **Environment Variables**: Sensitive data in .env files

## 🧪 Testing

Run the test suite:

```bash
pnpm test
```

Test coverage includes:
- Course filtering (category, difficulty, combined)
- Search and autocomplete functionality
- User profile statistics
- Portfolio URL generation
- Credential display
- Filter state management

## 📦 Building for Production

```bash
pnpm build
```

This creates:
- Optimized React build in `dist/`
- Compiled server code in `dist/`

## 🚢 Deployment

### Deploy to Manus Hosting

1. Create a checkpoint in the Manus Management UI
2. Click the "Publish" button
3. Configure custom domain if needed

### Deploy Smart Contract

```bash
npx hardhat run scripts/deploy.ts --network mumbai
```

This deploys the CredentialRegistry contract to Polygon Mumbai testnet.

### Deploy Payment Processing

Update environment variables with production Stripe keys:
```bash
STRIPE_SECRET_KEY=sk_live_...
VITE_STRIPE_PUBLISHABLE_KEY=pk_live_...
```

## 🔄 API Documentation

### tRPC Procedures

All backend procedures are defined in `server/routers.ts` and organized by feature:

#### Course Management
- `course.getByField(field)` - Get courses by field
- `course.getEnrollments(userId)` - Get user's enrolled courses
- `course.enroll(courseId, paymentMethod)` - Enroll in a course
- `course.create(courseData)` - Create a new course

#### Credentials
- `credential.getCredentials(userId)` - Get user's earned credentials
- `credential.verify(hash)` - Verify a credential on blockchain
- `credential.issue(courseId, userId)` - Issue a new credential

#### Payments
- `payment.processUSD(amount, courseId)` - Process USD payment
- `payment.processCRD(amount, courseId)` - Process CRD payment
- `payment.processDual(usdAmount, crdAmount, courseId)` - Process dual payment

#### Authentication
- `auth.me()` - Get current user info
- `auth.logout()` - Logout current user

### Frontend Usage

```typescript
import { trpc } from "@/lib/trpc";

// Query data
const { data: courses } = trpc.course.getByField.useQuery("technology");

// Mutate data
const { mutate: enrollCourse } = trpc.course.enroll.useMutation({
  onSuccess: () => {
    console.log("Enrolled successfully!");
  },
});

enrollCourse({ courseId: 1, paymentMethod: "usd" });
```

## 🎨 UI Components

Pre-built components available in `client/src/components/`:

- **DashboardLayout** - Full dashboard with sidebar navigation
- **AIChatBox** - Chat interface with streaming support
- **Map** - Google Maps integration
- **Button, Card, Dialog** - shadcn/ui components
- **Form components** - Input, Select, Textarea, etc.

## 📊 Database Schema

Key tables:
- `users` - User accounts and profiles
- `courses` - Course information
- `enrollments` - User course enrollments
- `credentials` - Earned credentials
- `payments` - Payment records
- `reviews` - Course reviews and vetting

See `drizzle/schema.ts` for complete schema.

## 🔗 Smart Contracts

### CredentialRegistry.sol

Deployed on Polygon Mumbai testnet:

```solidity
// Issue a credential
function issueCredential(
  address learner,
  string memory courseName,
  string memory credentialURI
) public onlyIssuer
```

Features:
- Immutable credential records
- Verifiable on-chain
- Shareable credential URIs
- Access control for issuers

## 📝 Environment Variables

```env
# Database
DATABASE_URL=mysql://user:password@host:3306/credence

# Authentication
JWT_SECRET=your_jwt_secret_key
VITE_APP_ID=your_oauth_app_id
OAUTH_SERVER_URL=https://api.manus.im
VITE_OAUTH_PORTAL_URL=https://portal.manus.im

# Payments
STRIPE_SECRET_KEY=sk_test_...
VITE_STRIPE_PUBLISHABLE_KEY=pk_test_...

# Blockchain
POLYGON_RPC_URL=https://rpc-mumbai.maticvigil.com
PRIVATE_KEY=your_wallet_private_key

# Storage
AWS_ACCESS_KEY_ID=your_access_key
AWS_SECRET_ACCESS_KEY=your_secret_key
AWS_REGION=us-east-1
AWS_BUCKET_NAME=credence-storage

# LLM (for AI vetting)
OPENAI_API_KEY=sk_...
```

## 🤝 Contributing

1. Create a feature branch: `git checkout -b feature/your-feature`
2. Commit changes: `git commit -am 'Add new feature'`
3. Push to branch: `git push origin feature/your-feature`
4. Submit a pull request

## 📖 Documentation

- [API Documentation](./docs/API.md)
- [Smart Contract Guide](./docs/CONTRACTS.md)
- [Deployment Guide](./docs/DEPLOYMENT.md)
- [Architecture Overview](./docs/ARCHITECTURE.md)

## 🐛 Known Issues

- Stripe payment processor currently uses mock implementation for POC
- Smart contract deployment requires testnet faucet funds
- Some reviewer dashboard features pending backend integration

## 🗺️ Roadmap

### Phase 1 (Current)
- ✅ Course discovery and filtering
- ✅ User profiles and portfolios
- ✅ Basic credential issuance
- ✅ Payment processing (mock)

### Phase 2 (In Progress)
- 🔄 Real Stripe integration
- 🔄 Smart contract deployment to mainnet
- 🔄 Reviewer dashboard backend
- 🔄 Employer verification API

### Phase 3 (Planned)
- 📋 CRD token staking and rewards
- 📋 Advanced analytics dashboard
- 📋 Mobile app (React Native)
- 📋 Institutional partnerships
- 📋 API marketplace

## 📞 Support

- **Issues**: Report bugs on [GitHub Issues](https://github.com/musanzimakwe-ux/Credence-Repo/issues)
- **Discussions**: Join [GitHub Discussions](https://github.com/musanzimakwe-ux/Credence-Repo/discussions)
- **Email**: support@credence.dev

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👥 Team

**Credence Platform** is built by the Manus team and community contributors.

## 🙏 Acknowledgments

- Manus platform for OAuth and infrastructure
- Polygon for blockchain infrastructure
- Stripe for payment processing
- shadcn/ui for component library
- Drizzle ORM for database management

---

**Version**: 1.0.0  
**Last Updated**: February 15, 2026  
**Status**: Active Development

For the latest updates, visit [credence-landing.manus.space](https://credence-landing.manus.space)
