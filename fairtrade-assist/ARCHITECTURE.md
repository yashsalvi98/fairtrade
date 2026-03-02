# FairTrade Assist - Architecture Documentation

## System Architecture

### High-Level Overview

```
┌─────────────────────────────────────────────────────────────┐
│                         User Browser                         │
│                    (React SPA - JavaScript)                  │
└────────────────────────┬────────────────────────────────────┘
                         │
                         │ HTTPS
                         ▼
┌─────────────────────────────────────────────────────────────┐
│                    AWS Amplify / S3                          │
│                  (Static Website Hosting)                    │
└─────────────────────────────────────────────────────────────┘
                         │
                         │ REST API Calls
                         ▼
┌─────────────────────────────────────────────────────────────┐
│                   Amazon API Gateway                         │
│                      (REST API)                              │
│  • CORS enabled                                              │
│  • Rate limiting                                             │
│  • Request validation                                        │
└────────────────────────┬────────────────────────────────────┘
                         │
                         │ Invoke
                         ▼
┌─────────────────────────────────────────────────────────────┐
│                      AWS Lambda                              │
│                   (Node.js 18 Runtime)                       │
│  • Function: askAI.handler                                   │
│  • Memory: 256 MB                                            │
│  • Timeout: 10 seconds                                       │
│  • IAM Role: BedrockInvokeAccess                            │
└────────────────────────┬────────────────────────────────────┘
                         │
                         │ InvokeModel API
                         ▼
┌─────────────────────────────────────────────────────────────┐
│                    Amazon Bedrock                            │
│              (Claude 3 Haiku Foundation Model)               │
│  • Model ID: anthropic.claude-3-haiku-20240307-v1:0         │
│  • Max Tokens: 1024                                          │
│  • Temperature: 0.7                                          │
└─────────────────────────────────────────────────────────────┘
```

## Component Details

### Frontend Layer

**Technology**: React 18 (JavaScript)

**Key Components**:
- `ProductContext`: Global state management for user selections
- `Dashboard`: Product context selection interface
- `MarketData`: Price visualization with charts
- `FairnessAnalyzer`: Bid/offer evaluation
- `AIAssistant`: Conversational interface
- `Marketplace`: Product listings
- `Opportunities`: Business opportunity discovery
- `Schemes`: Government schemes browser

**State Management**:
- React Context API for product context
- Local component state for UI interactions
- No Redux (keeping it simple)

**API Communication**:
- Axios for HTTP requests
- Centralized API service (`services/api.js`)
- Error handling and retry logic

**Hosting Options**:
1. AWS Amplify (recommended for CI/CD)
2. S3 + CloudFront (manual deployment)

### API Layer

**Technology**: Amazon API Gateway (REST)

**Configuration**:
- Stage: `prod`
- CORS: Enabled for all origins (*)
- Methods: POST, OPTIONS
- Endpoint: `/ask-ai`

**Features**:
- Request/response transformation
- API key support (optional)
- Usage plans (optional)
- CloudWatch logging

**Security**:
- HTTPS only
- CORS headers
- Input validation
- Rate limiting (configurable)

### Compute Layer

**Technology**: AWS Lambda (Node.js 18)

**Function: askAI**
- Handler: `askAI.handler`
- Runtime: nodejs18.x
- Memory: 256 MB
- Timeout: 10 seconds
- Concurrency: Default (1000)

**Environment Variables**:
```
AWS_REGION=us-east-1
BEDROCK_MODEL_ID=anthropic.claude-3-haiku-20240307-v1:0
MAX_TOKENS=1024
TEMPERATURE=0.7
```

**IAM Permissions**:
```json
{
  "Effect": "Allow",
  "Action": ["bedrock:InvokeModel"],
  "Resource": ["arn:aws:bedrock:*::foundation-model/*"]
}
```

**Error Handling**:
- Input validation
- Bedrock API errors
- Timeout handling
- Generic error responses

### AI Layer

**Technology**: Amazon Bedrock

**Model**: Claude 3 Haiku
- Fast responses (~1-2 seconds)
- Cost-effective ($0.25 per 1M input tokens)
- Good for conversational AI
- Context window: 200K tokens

**Prompt Engineering**:
- System context about FairTrade Assist
- User product context injection
- Clear instructions for response format
- Temperature 0.7 for balanced creativity

**Token Management**:
- Max output: 1024 tokens
- Average response: ~300 tokens
- Cost per query: ~$0.0005

## Data Flow

### AI Assistant Query Flow

```
1. User types question in frontend
   ↓
2. Frontend sends POST to /ask-ai
   {
     "question": "What affects prices?",
     "context": {
       "product": "Tomato",
       "location": {...}
     }
   }
   ↓
3. API Gateway validates and forwards
   ↓
4. Lambda handler receives event
   ↓
5. Build context-aware prompt
   ↓
6. Invoke Bedrock with prompt
   ↓
7. Bedrock returns AI response
   ↓
8. Lambda formats response
   {
     "answer": "Market prices are affected by...",
     "context": {...},
     "timestamp": "2024-..."
   }
   ↓
9. API Gateway returns to frontend
   ↓
10. Frontend displays response
```

### Market Data Flow (Mock)

```
1. User completes product context
   ↓
2. Frontend calls getMarketData()
   ↓
3. Mock data generated locally
   (No backend call for hackathon)
   ↓
4. Display prices and charts
```

## Scalability

### Current Limits
- Lambda: 1000 concurrent executions (default)
- API Gateway: 10,000 requests/second
- Bedrock: Model-specific throttling

### Auto-Scaling
- Lambda: Automatic (scales to zero)
- API Gateway: Automatic
- Frontend: CDN caching

### Cost Scaling
- 1,000 queries/month: ~$0.75
- 10,000 queries/month: ~$7.50
- 100,000 queries/month: ~$75

## Security Architecture

### Authentication (Future)
- AWS Cognito user pools
- JWT tokens
- API Gateway authorizers

### Authorization
- IAM roles for Lambda
- Resource-based policies
- Least privilege principle

### Data Protection
- HTTPS in transit
- No sensitive data storage
- Input sanitization
- Output validation

### Network Security
- VPC not required (public services)
- Security groups (if VPC added)
- NACLs (if VPC added)

## Monitoring & Observability

### CloudWatch Logs
- Lambda execution logs
- API Gateway access logs
- Error tracking

### CloudWatch Metrics
- Lambda invocations
- Lambda duration
- Lambda errors
- API Gateway requests
- API Gateway latency

### Alarms (Recommended)
- Lambda error rate > 5%
- API Gateway 5xx errors
- Lambda duration > 8 seconds
- Estimated charges > $10

### X-Ray Tracing (Optional)
- End-to-end request tracing
- Performance bottleneck identification
- Service map visualization

## Deployment Architecture

### Infrastructure as Code
- AWS SAM template (template.yaml)
- CloudFormation stack
- Version controlled

### CI/CD (Future)
```
GitHub → GitHub Actions → SAM Deploy → AWS
```

### Environments
- Development: Local testing
- Production: AWS deployment

### Rollback Strategy
- CloudFormation stack rollback
- Previous Lambda version
- API Gateway stage rollback

## Performance Optimization

### Frontend
- Code splitting (React lazy loading)
- Image optimization
- Minification and bundling
- CDN caching (CloudFront)

### Backend
- Lambda warm-up (optional)
- Connection pooling (if DB added)
- Response caching (API Gateway)
- Bedrock response streaming (future)

### Network
- CloudFront edge locations
- API Gateway caching
- Compression (gzip)

## Disaster Recovery

### Backup Strategy
- Frontend: S3 versioning
- Lambda: Version snapshots
- Infrastructure: SAM template in Git

### Recovery Time Objective (RTO)
- Frontend: < 5 minutes (redeploy)
- Backend: < 10 minutes (CloudFormation)

### Recovery Point Objective (RPO)
- No data loss (stateless system)
- Configuration: Last Git commit

## Cost Optimization

### Current Optimizations
1. Serverless (pay per use)
2. Free Tier utilization
3. Token limits (1024 max)
4. Short Lambda timeout (10s)
5. No database (static data)
6. No background jobs

### Future Optimizations
1. Reserved concurrency
2. Provisioned concurrency (if needed)
3. S3 Intelligent-Tiering
4. CloudFront caching
5. API Gateway caching

## Technology Decisions

### Why React?
- Component reusability
- Large ecosystem
- Easy to learn
- Good mobile support

### Why JavaScript (not TypeScript)?
- Faster development
- Less build complexity
- Hackathon constraint
- Easier for beginners

### Why Lambda?
- No server management
- Auto-scaling
- Pay per use
- Free Tier

### Why Bedrock?
- Managed service
- No model hosting
- Multiple models
- Pay per token

### Why Claude 3 Haiku?
- Fast responses
- Cost-effective
- Good quality
- Conversational

## Future Architecture

### Phase 2 Enhancements
- DynamoDB for user data
- Cognito for authentication
- S3 for file uploads
- SQS for async processing

### Phase 3 Enhancements
- Real-time updates (WebSocket)
- Mobile app (React Native)
- Multi-region deployment
- Advanced analytics

### Production Readiness
- WAF for security
- Route 53 for DNS
- ACM for SSL
- CloudTrail for auditing
- Config for compliance
