**: 10

**Status**: ✅ Complete and ready for deployment!
ucket (frontend build/)
├── CloudFormation Stack (backend)
├── Lambda Function (deployed code)
└── API Gateway (REST endpoint)
```

---

## 📈 Growth Path

### Current Structure (v1.0)
- 34 files
- 7 features
- 1 API endpoint
- ~2,000 lines of code

### Future Structure (v2.0)
- Add: Authentication (Cognito)
- Add: Database (DynamoDB)
- Add: Real data APIs
- Add: More Lambda functions
- Expand: 10+ features

---

**Total Files**: 35
**Total Directories**: 10
**Total Lines of Code**: ~2,000+
**Documentation Pagesnts**: 1 (/ask-ai)
- **AWS Services**: 4 (Lambda, API Gateway, Bedrock, IAM)
- **Dependencies**: 1 npm package (@aws-sdk)

### Documentation Complexity
- **Total Docs**: 9 markdown files
- **Total Words**: ~15,000 words
- **Total Pages**: ~60 pages (if printed)

---

## 🚀 Deployment Artifacts

### Development
```
fairtrade-assist/
├── frontend/node_modules/     (npm install)
├── backend/lambda/node_modules/ (npm install)
└── .env files                  (manual creation)
```

### Production
```
AWS Cloud:
├── S3 By
2. **backend/lambda/askAI.js** - Backend entry

### For DevOps
1. **backend/serverless-config/template.yaml** - Infrastructure
2. **DEPLOYMENT.md** - Deployment guide

---

## 📊 Complexity Metrics

### Frontend Complexity
- **Components**: 8 (1 shared, 7 pages)
- **Routes**: 7 pages
- **Context Providers**: 1 (ProductContext)
- **Services**: 2 (API, MockData)
- **Dependencies**: ~10 npm packages

### Backend Complexity
- **Lambda Functions**: 1 (askAI)
- **Helper Modules**: 1 (bedrockClient)
- **API Endpoinfig/samconfig.toml ← SAM config
frontend/.env.example                    ← Frontend config
```

### "Where is the documentation?"
```
Root directory/
├── README.md            ← Start here
├── QUICKSTART.md        ← Quick setup
├── DEPLOYMENT.md        ← Deployment guide
└── [6 more docs]        ← Additional guides
```

---

## 🎯 Entry Points

### For Users
1. **README.md** - Start here for overview
2. **QUICKSTART.md** - Quick 30-minute setup

### For Developers
1. **frontend/src/index.js** - Frontend entrjs ← UI component
```

### "Where are the React pages?"
```
frontend/src/pages/
├── Dashboard.js         ← Product selection
├── MarketData.js        ← Price visualization
├── FairnessAnalyzer.js  ← Price analysis
├── AIAssistant.js       ← AI chat
├── Marketplace.js       ← Product listings
├── Opportunities.js     ← Business opportunities
└── Schemes.js           ← Government schemes
```

### "Where is the deployment config?"
```
backend/serverless-config/template.yaml  ← SAM template
backend/serverless-coles)
```

### By File Type
```
JavaScript (.js):     ~180 KB (15 files)
Markdown (.md):       ~50 KB  (10 files)
JSON (.json):         ~5 KB   (3 files)
CSS (.css):           ~8 KB   (2 files)
YAML (.yaml):         ~3 KB   (1 file)
HTML (.html):         ~2 KB   (1 file)
Config (other):       ~2 KB   (3 files)
```

---

## 🔍 Quick File Finder

### "Where is the AI integration?"
```
backend/lambda/bedrockClient.js  ← Bedrock client
backend/lambda/askAI.js          ← Lambda handler
frontend/src/pages/AIAssistant. │
   └──────────┘ └────────┘ └──────┘ └─────────┘
        │            │         │          │
        ▼            ▼         ▼          ▼
    Header.js  ProductContext  7 Pages   api.js
                    .js                  mockData.js
```

---

## 📏 Size Breakdown

### By Directory
```
Root Level:           ~50 KB  (Documentation)
backend/              ~30 KB  (Lambda + Config)
frontend/src/         ~150 KB (React code)
frontend/public/      ~2 KB   (HTML)
Total Project:        ~232 KB (excluding node_modu      │
                    ┌─────────────────────────┘
                    │
        ┌───────────┼───────────┬──────────┐
        ▼           ▼           ▼          ▼
    ┌──────┐  ┌──────────┐ ┌──────┐  ┌─────────┐
    │Public│  │   src    │ │Config│  │  Docs   │
    └──────┘  └──────────┘ └──────┘  └─────────┘
                    │
        ┌───────────┼───────────┬──────────┐
        ▼           ▼           ▼          ▼
   ┌──────────┐ ┌────────┐ ┌──────┐ ┌─────────┐
   │Components│ │Context │ │Pages │ │Services │
            ┌──────────┐    ┌──────────┐      │
            │  Lambda  │    │   SAM    │      │
            │Functions │    │  Config  │      │
            └──────────┘    └──────────┘      │
                 │                             │
         ┌───────┴────────┐                   │
         ▼                ▼                   │
    ┌────────┐      ┌──────────┐            │
    │askAI.js│      │bedrockClient│          │
    └────────┘      └──────────┘            │
                                               ┌───────────────────┼───────────────────┐
        │                   │                   │
        ▼                   ▼                   ▼
┌───────────────┐  ┌────────────────┐  ┌──────────────┐
│ Documentation │  │    Backend     │  │   Frontend   │
│   (9 files)   │  │  (Serverless)  │  │    (React)   │
└───────────────┘  └────────────────┘  └──────────────┘
                            │                   │
                    ┌───────┴───────┐          │
                    ▼               ▼         PS)
React Frontend (Amplify/S3)
    ↓ (REST API)
API Gateway
    ↓ (Invoke)
Lambda Function
    ↓ (InvokeModel)
Amazon Bedrock
    ↓ (Response)
Lambda → API Gateway → Frontend → User
```

---

## 🎨 Visual Directory Map

```
┌─────────────────────────────────────────────────────────────┐
│                    FAIRTRADE-ASSIST                          │
│                   (Root Directory)                           │
└─────────────────────────────────────────────────────────────┘
                            │
 └── Router
│       ├── Dashboard
│       │   └── Header
│       ├── MarketData
│       │   └── Header
│       ├── FairnessAnalyzer
│       │   └── Header
│       ├── AIAssistant
│       │   └── Header
│       ├── Marketplace
│       │   └── Header
│       ├── Opportunities
│       │   └── Header
│       └── Schemes
│           └── Header
```

### Backend Flow
```
API Gateway
    ↓
askAI.js (Lambda Handler)
    ↓
bedrockClient.js
    ↓
Amazon Bedrock (Claude 3 Haiku)
```

### Data Flow
```
User Browser
    ↓ (HTT(Serverless)
```
⚡ Application Layer
├── Lambda Functions
│   ├── askAI.js (Main handler)
│   └── bedrockClient.js (Bedrock integration)
└── Infrastructure
    ├── template.yaml (CloudFormation)
    └── samconfig.toml (Deployment config)
```

### Layer 4: AWS Services (Cloud)
```
☁️ Cloud Layer
├── API Gateway (REST API)
├── Lambda (Compute)
├── Bedrock (AI)
└── Amplify/S3 (Hosting)
```

---

## 📦 Component Relationships

### Frontend Component Hierarchy
```
App.js (Root)
├── ProductContextProvider (Wrapper)
│    (Root)
```
📚 Documentation Layer
├── User Guides (README, QUICKSTART, DEPLOYMENT)
├── Technical Docs (ARCHITECTURE, FEATURES, TESTING)
└── Reference (INDEX, PROJECT-SUMMARY, infrastructure-notes)
```

### Layer 2: Frontend (React SPA)
```
🎨 Presentation Layer
├── Entry Point (index.js, App.js)
├── Routing (React Router in App.js)
├── State Management (ProductContext)
├── UI Components (Header)
├── Pages (7 feature pages)
├── Services (API client, mock data)
└── Styles (CSS files)
```

### Layer 3: Backend ge.json         # Lambda dependencies
├── serverless-config/template.yaml    # SAM template
└── serverless-config/samconfig.toml   # SAM config

Frontend:
├── package.json                # Frontend dependencies
├── .env.example                # Environment template
└── public/index.html           # HTML template
```

### 🎨 Style Files (2)
```
Frontend:
├── src/App.css                 # Component styles
└── src/index.css               # Global styles
```

---

## 🏗️ Architecture Layers

### Layer 1: Documentations    # Page 4
├── src/pages/Marketplace.js    # Page 5
├── src/pages/Opportunities.js  # Page 6
├── src/pages/Schemes.js        # Page 7
├── src/services/api.js         # API client
└── src/services/mockData.js    # Mock data

Backend (2):
├── lambda/askAI.js             # Lambda handler
└── lambda/bedrockClient.js     # Bedrock client
```

### 📄 Configuration Files (8)
```
Root:
└── .gitignore                  # Git ignore rules

Backend:
├── package.json                # Build dependencies
├── lambda/packaive summary
├── infrastructure-notes.md     # AWS infrastructure
└── INDEX.md                    # Navigation guide
```

### 🔷 JavaScript Files (15)
```
Frontend (13):
├── src/App.js                  # Main app
├── src/index.js                # Entry point
├── src/components/Header.js    # Header component
├── src/context/ProductContext.js # State management
├── src/pages/Dashboard.js      # Page 1
├── src/pages/MarketData.js     # Page 2
├── src/pages/FairnessAnalyzer.js # Page 3
├── src/pages/AIAssistant.jackage.json, .env.example)
- **Total Lines**: ~1,800 lines of code

---

## 🎯 File Categories

### 📚 Documentation Files (9)
```
Root/
├── README.md                    # Main overview (primary entry point)
├── QUICKSTART.md               # Quick 30-min setup
├── DEPLOYMENT.md               # Detailed deployment steps
├── ARCHITECTURE.md             # Technical architecture
├── FEATURES.md                 # Feature documentation
├── TESTING.md                  # Testing guide
├── PROJECT-SUMMARY.md          # Executel (11 files)
- **Documentation**: 9 markdown files
- **Configuration**: 1 gitignore file
- **Total Size**: ~50 KB

### Backend (7 files)
- **Lambda Functions**: 2 JavaScript files
- **Configuration**: 3 files (package.json, template.yaml, samconfig.toml)
- **Documentation**: 1 README
- **Total Lines**: ~250 lines of code

### Frontend (17 files)
- **React Components**: 8 JavaScript files
- **Pages**: 7 page components
- **Services**: 2 service files
- **Styles**: 2 CSS files
- **Configuration**: 2 files (p                 # API and data services
            ├── 🔷 api.js                  # API client & mock services
            └── 🔷 mockData.js             # Sample data for hackathon
```

---

## 📊 Directory Statistics

### Root Levs
        │   ├── 🔷 AIAssistant.js          # AI chat interface (Bedrock)
        │   ├── 🔷 Dashboard.js            # Product context selection
        │   ├── 🔷 FairnessAnalyzer.js     # Price fairness analysis
        │   ├── 🔷 MarketData.js           # Market prices & trends
        │   ├── 🔷 Marketplace.js          # Product listings
        │   ├── 🔷 Opportunities.js        # Business opportunities
        │   └── 🔷 Schemes.js              # Government schemes
        │
        └── 🔌 services/   component
        ├── 🎨 index.css                   # Global styles
        ├── 🔷 index.js                    # Application entry point
        │
        ├── 🧩 components/                 # Reusable UI components
        │   └── 🔷 Header.js               # Navigation header component
        │
        ├── 🔄 context/                    # Global state management
        │   └── 🔷 ProductContext.js       # Product context provider
        │
        ├── 📄 pages/                      # Main application page                    # React Frontend Application
    ├── 📄 .env.example                    # Environment variables template
    ├── 📄 package.json                    # Frontend dependencies
    │
    ├── 🌐 public/                         # Static public assets
    │   └── 📄 index.html                  # HTML template
    │
    └── 💻 src/                            # Source code
        ├── 🎨 App.css                     # Main application styles
        ├── 🔷 App.js                      # Main applicationl              # CloudFormation SAM template
│
└── 🎨 frontend/       ation
│       └── 📄 template.yamnt.js           # Amazon Bedrock integration
│   │   └── 📄 package.json               # Lambda dependencies
│   │
│   └── ⚙️ serverless-config/             # Infrastructure as Code
│       ├── 📄 samconfig.toml             # SAM CLI configurDME.md                           # Main project documentation
├── 📋 TESTING.md                          # Testing guide and checklist
│
├── 🔧 backend/                            # Backend Lambda Functions
│   ├── 📄 package.json                    # Build dependencies
│   ├── 📖 README.md                       # Backend documentation
│   │
│   ├── ⚡ lambda/                         # Lambda function code
│   │   ├── 🔷 askAI.js                   # Main Lambda handler (AI endpoint)
│   │   ├── 🔷 bedrockCliery
├── 📒 QUICKSTART.md                       # 30-minute setup guide
├── 📖 REAfairtrade-assist/
│
├── 📄 .gitignore                          # Git ignore rules
├── 📘 ARCHITECTURE.md                     # Technical architecture documentation
├── 📗 DEPLOYMENT.md                       # Step-by-step deployment guide
├── 📙 FEATURES.md                         # Complete feature documentation
├── 📕 INDEX.md                            # Project navigation guide
├── 📔 infrastructure-notes.md             # AWS infrastructure details
├── 📓 PROJECT-SUMMARY.md                  # Executive summa# FairTrade Assist - Directory Structure

## 📁 Complete Project Tree

```
