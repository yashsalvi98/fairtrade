# Design Document: FairTrade Assist

## Overview

FairTrade Assist is a web-based platform that empowers small producers, traders, artisans, MSMEs, and informal sellers in India with transparent market information and AI-powered guidance. The system follows a modern three-tier architecture with a React frontend, Node.js backend, and external data integration layer.

The platform's core value proposition is democratizing access to market intelligence through an intuitive interface that requires minimal technical expertise while providing sophisticated analysis capabilities.

## Architecture

### High-Level Architecture

```mermaid
graph TB
    subgraph "Frontend Layer"
        A[React Web Application]
        B[Context Management]
        C[AI Chat Interface]
    end
    
    subgraph "Backend Layer"
        D[Node.js API Server]
        E[Authentication Service]
        F[Market Data Service]
        G[AI Integration Service]
    end
    
    subgraph "Data Layer"
        H[User Database]
        I[Product Listings DB]
        J[Cache Layer]
    end
    
    subgraph "External Services"
        K[AGMARKNET API]
        L[Government Schemes API]
        M[OpenAI API]
        N[Location Services]
    end
    
    A --> D
    B --> D
    C --> G
    D --> H
    D --> I
    D --> J
    F --> K
    F --> L
    G --> M
    D --> N
```

### Technology Stack

**Frontend:**
- React 18 with functional components and hooks
- React Router for navigation
- Axios for API communication
- Material-UI or Tailwind CSS for responsive design
- Context API for state management

**Backend:**
- Node.js with Express.js framework
- JWT for authentication
- Rate limiting and security middleware
- RESTful API design patterns

**Database:**
- MongoDB for user data and product listings
- Redis for caching market data and session management

**External Integrations:**
- AGMARKNET Portal for market prices
- OpenAI API for conversational AI
- Government data portals for schemes information

## Components and Interfaces

### Frontend Components

#### Dashboard Component
- **Purpose**: Central hub for product context selection and navigation
- **State Management**: Maintains selected product context (category, product, location)
- **Key Features**: 
  - Three-step context selection workflow
  - Quick access to recent selections
  - Navigation to all platform sections

#### Market Data Component
- **Purpose**: Display current prices, trends, and market analysis
- **Data Sources**: AGMARKNET API, cached historical data
- **Visualization**: Charts for price trends, comparison tables
- **Real-time Updates**: Polling mechanism for fresh data

#### Fairness Analyzer Component
- **Purpose**: Evaluate bid/offer fairness against market rates
- **Input Validation**: Price range validation, context verification
- **Analysis Engine**: Comparison algorithms with regional adjustments
- **Output**: Visual indicators (fair/unfair) with explanatory text

#### Marketplace Component
- **Purpose**: Product listing and discovery interface
- **Features**: 
  - Create/edit product listings
  - Search and filter functionality
  - Contact information display
  - No payment processing integration

#### Opportunity Discovery Component
- **Purpose**: Display business opportunities and market expansion possibilities
- **Data Integration**: Location-based opportunity matching
- **Categories**: Nearby markets, inter-state opportunities, export awareness

#### AI Assistant Component
- **Purpose**: Conversational interface for user guidance
- **Integration**: OpenAI API with context-aware prompts
- **Features**: 
  - Context-sensitive responses
  - Market explanation capabilities
  - Platform navigation assistance

### Backend Services

#### Authentication Service
```javascript
interface AuthService {
  register(userData: UserRegistration): Promise<AuthResult>
  login(credentials: LoginCredentials): Promise<AuthResult>
  validateToken(token: string): Promise<UserSession>
  refreshToken(refreshToken: string): Promise<AuthResult>
}
```

#### Market Data Service
```javascript
interface MarketDataService {
  getCurrentPrices(context: ProductContext): Promise<MarketPrices>
  getHistoricalTrends(context: ProductContext, days: number): Promise<PriceTrend[]>
  analyzeFairness(context: ProductContext, price: number): Promise<FairnessAnalysis>
  updateMarketData(): Promise<void>
}
```

#### AI Integration Service
```javascript
interface AIService {
  processQuery(query: string, context: UserContext): Promise<AIResponse>
  explainMarketData(data: MarketData, userLevel: string): Promise<string>
  generateNegotiationTips(analysis: FairnessAnalysis): Promise<string[]>
}
```

#### Opportunity Service
```javascript
interface OpportunityService {
  findNearbyOpportunities(context: ProductContext): Promise<Opportunity[]>
  getInterstateOpportunities(context: ProductContext): Promise<Opportunity[]>
  getExportOpportunities(productCategory: string): Promise<ExportInfo[]>
}
```

## Data Models

### Core Data Structures

#### User Model
```javascript
interface User {
  id: string
  email: string
  name: string
  phoneNumber: string
  location: Location
  businessType: 'producer' | 'trader' | 'artisan' | 'msme' | 'informal_seller'
  preferredLanguage: string
  createdAt: Date
  lastActive: Date
}
```

#### Product Context Model
```javascript
interface ProductContext {
  category: ProductCategory
  product: string
  location: Location
  userId: string
  timestamp: Date
}

interface ProductCategory {
  id: string
  name: string
  subcategories: string[]
}

interface Location {
  state: string
  district: string
  market?: string
  coordinates?: {
    latitude: number
    longitude: number
  }
}
```

#### Market Data Model
```javascript
interface MarketPrices {
  product: string
  location: Location
  currentPrice: {
    min: number
    max: number
    modal: number
  }
  unit: string
  lastUpdated: Date
  source: string
  confidence: number
}

interface PriceTrend {
  date: Date
  price: number
  volume?: number
}
```

#### Product Listing Model
```javascript
interface ProductListing {
  id: string
  sellerId: string
  productName: string
  category: string
  description: string
  quantity: number
  unit: string
  location: Location
  contactInfo: ContactInfo
  images?: string[]
  createdAt: Date
  expiresAt: Date
  isActive: boolean
}
```

#### Fairness Analysis Model
```javascript
interface FairnessAnalysis {
  inputPrice: number
  marketPrice: MarketPrices
  verdict: 'fair' | 'above_market' | 'below_market'
  deviation: number
  confidence: number
  explanation: string
  negotiationTips?: string[]
  regionalFactors: string[]
}
```

### Database Schema Design

**Users Collection:**
- Primary key: ObjectId
- Indexes: email (unique), phoneNumber, location.state
- Validation: Email format, phone number format

**ProductListings Collection:**
- Primary key: ObjectId
- Indexes: sellerId, category, location.state, createdAt
- TTL Index: expiresAt for automatic cleanup

**MarketData Collection:**
- Primary key: Compound (product, location, date)
- Indexes: product, location.state, lastUpdated
- TTL Index: 90 days for historical data cleanup

**UserSessions Collection:**
- Primary key: sessionId
- TTL Index: 24 hours for automatic cleanup
- Stores: userId, productContext, preferences

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system—essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

Based on the requirements analysis, the following properties ensure the system behaves correctly across all valid inputs and scenarios:

### Property 1: Context Selection and Persistence
*For any* user session, when a complete product context (category, product, location) is selected, the system should store and maintain that context throughout the session until explicitly changed.
**Validates: Requirements 1.4, 8.4**

### Property 2: Category-Product Relationship Integrity
*For any* product category selection, all returned products should belong to that category, and selecting any returned product should trigger location selection options.
**Validates: Requirements 1.2, 1.3**

### Property 3: Context Validation Enforcement
*For any* incomplete product context (missing category, product, or location), the system should prevent proceeding to market data or analysis features.
**Validates: Requirements 1.5**

### Property 4: Market Data Display Completeness
*For any* valid product context, when market prices are displayed, the response should include current prices, historical trends, data source, and last update timestamp.
**Validates: Requirements 2.1, 2.2, 2.5**

### Property 5: Market Data Fallback Behavior
*For any* product context where local market data is unavailable, the system should display regional or national averages with clear disclaimers indicating the data source level.
**Validates: Requirements 2.3**

### Property 6: Fairness Analysis Completeness
*For any* bid or offer amount with valid product context, the fairness analysis should categorize the price (fair/above/below market), include location-specific factors, and provide explanatory reasoning.
**Validates: Requirements 3.1, 3.2, 3.4, 3.5**

### Property 7: Conditional Negotiation Guidance
*For any* fairness analysis that determines a bid/offer is significantly below market rate, the system should provide negotiation suggestions along with the analysis.
**Validates: Requirements 3.3**

### Property 8: Product Listing Creation and Validation
*For any* product listing submission, the system should validate all required fields (description, quantity, contact information) and either create a valid listing or reject incomplete submissions with specific error messages.
**Validates: Requirements 4.1, 4.5**

### Property 9: Search Result Relevance
*For any* product search query with location and product type criteria, all returned listings should match the specified criteria and include complete seller contact information.
**Validates: Requirements 4.2, 4.4**

### Property 10: Payment Processing Prohibition
*For any* user interaction within the platform, no payment processing functionality should be accessible or executable.
**Validates: Requirements 4.3**

### Property 11: Opportunity Discovery Relevance
*For any* opportunity discovery request with user location and product context, returned opportunities should be geographically relevant and include distance, market requirements, and demand information.
**Validates: Requirements 5.1, 5.4, 5.5**

### Property 12: Inter-state and Export Opportunity Inclusion
*For any* opportunity discovery response, when applicable opportunities exist, the results should include inter-state trading possibilities and export market information for eligible product categories.
**Validates: Requirements 5.2, 5.3**

### Property 13: Government Schemes Discovery Completeness
*For any* schemes discovery request, returned schemes should be relevant to the user's product category and location, properly categorized by type, and include eligibility criteria, application processes, and official contact information.
**Validates: Requirements 6.1, 6.2, 6.3, 6.4**

### Property 14: AI Assistant Context Awareness
*For any* user question to the AI assistant, the response should be relevant to the user's current product context and focus on decision support rather than specific trading recommendations.
**Validates: Requirements 7.1, 7.3**

### Property 15: AI Assistant Platform Knowledge
*For any* question about platform features or usage, the AI assistant should provide helpful explanations or, when unable to answer, provide alternative resources or contact information.
**Validates: Requirements 7.4, 7.5**

### Property 16: Responsive Design Functionality
*For any* screen size or device type (desktop, tablet, mobile), the platform interface should adapt appropriately and maintain full functionality.
**Validates: Requirements 8.3**

### Property 17: Help Content Availability
*For any* complex feature or interface element, appropriate help text or tooltips should be available to guide users.
**Validates: Requirements 8.5**

### Property 18: Data Security Implementation
*For any* user data transmission or storage operation, encryption should be applied, and no unauthorized data sharing should occur without explicit user consent.
**Validates: Requirements 9.1, 9.3**

### Property 19: Password Security Enforcement
*For any* password creation attempt, weak passwords should be rejected according to security criteria (minimum length, complexity requirements).
**Validates: Requirements 9.2**

### Property 20: Data Deletion Completeness
*For any* user account deletion request, all associated user data should be completely removed from the system.
**Validates: Requirements 9.5**

### Property 21: Error Handling and Data Freshness
*For any* service failure or data display, appropriate error messages should be shown, and market data displays should include freshness indicators and update delay information.
**Validates: Requirements 10.4, 10.5**

## Error Handling

### Error Categories and Responses

**Data Unavailability Errors:**
- Market data not available for specific location → Display regional/national averages with disclaimers
- Government schemes data outdated → Show last update timestamp and suggest checking official sources
- AI service temporarily unavailable → Provide fallback contact information and help resources

**User Input Errors:**
- Incomplete product context → Clear validation messages indicating missing fields
- Invalid bid/offer amounts → Range validation with suggested acceptable values
- Incomplete product listings → Field-specific error messages with completion guidance

**System Integration Errors:**
- External API failures → Graceful degradation with cached data when available
- Authentication service issues → Clear login/registration guidance
- Database connectivity problems → User-friendly error messages with retry options

**Security and Privacy Errors:**
- Unauthorized access attempts → Secure error responses without revealing system details
- Data validation failures → Generic error messages to prevent information disclosure
- Session timeout → Clear re-authentication prompts with context preservation

### Error Recovery Strategies

**Automatic Recovery:**
- Retry mechanisms for transient API failures
- Fallback to cached data when real-time data is unavailable
- Session restoration after temporary disconnections

**User-Guided Recovery:**
- Clear instructions for resolving input validation errors
- Alternative pathways when primary features are unavailable
- Help system integration for complex error scenarios

## Testing Strategy

### Dual Testing Approach

The testing strategy employs both unit testing and property-based testing to ensure comprehensive coverage:

**Unit Tests:**
- Focus on specific examples, edge cases, and error conditions
- Test integration points between components
- Validate specific user workflows and UI interactions
- Cover authentication, data validation, and API integration scenarios

**Property-Based Tests:**
- Verify universal properties across all inputs using randomized test data
- Ensure correctness properties hold for large input spaces
- Test system behavior under various data conditions
- Validate business logic consistency across different scenarios

### Property-Based Testing Configuration

**Testing Framework:** 
- Frontend: Use `fast-check` library for JavaScript/TypeScript property-based testing
- Backend: Use `fast-check` for Node.js property-based testing
- Each property test configured to run minimum 100 iterations

**Test Tagging Convention:**
Each property-based test must include a comment tag referencing the design document property:
```javascript
// Feature: fairtrade-assist, Property 1: Context Selection and Persistence
```

**Property Test Implementation:**
- Each correctness property listed above must be implemented as a single property-based test
- Tests should generate random valid inputs within the domain constraints
- Assertions should verify the universal property holds for all generated inputs

### Testing Coverage Requirements

**Frontend Testing:**
- Component rendering and user interaction flows
- State management and context persistence
- API integration and error handling
- Responsive design across device types

**Backend Testing:**
- API endpoint functionality and validation
- Database operations and data integrity
- External service integration and fallback behavior
- Authentication and security measures

**Integration Testing:**
- End-to-end user workflows
- Cross-component data flow
- External API integration reliability
- Performance under normal load conditions

### Test Data Management

**Mock Data Strategy:**
- Realistic market price data for testing fairness analysis
- Comprehensive product category and location datasets
- Government schemes data for discovery testing
- User profiles representing different business types

**Test Environment:**
- Isolated test database with controlled data sets
- Mock external API responses for consistent testing
- Configurable test scenarios for different market conditions
- Automated test data cleanup and regeneration