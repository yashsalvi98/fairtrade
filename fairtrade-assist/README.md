# FairTrade Assist

AI-powered market access and decision-support platform for small producers, traders, artisans, MSMEs, and informal sellers in India.

## Overview

FairTrade Assist bridges the information gap by providing:
- **Market Price Transparency**: Real-time and historical price data
- **Fairness Analysis**: AI-powered bid/offer evaluation
- **Opportunity Discovery**: Nearby markets, inter-state trade, export awareness
- **Government Schemes**: Discover relevant support programs
- **AI Assistant**: Natural language guidance and explanations

## Technology Stack

### Frontend
- React 18 (JavaScript)
- React Router for navigation
- Recharts for data visualization
- Axios for API communication
- Responsive CSS for mobile support

### Backend
- AWS Lambda (Node.js 18)
- Amazon API Gateway (REST)
- Amazon Bedrock (Claude 3 Haiku)
- AWS SAM for infrastructure as code

### Hosting
- AWS Amplify or S3 + CloudFront
- Serverless architecture (scales to zero)

## Project Structure

```
fairtrade-assist/
│
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   └── Header.js
│   │   ├── context/
│   │   │   └── ProductContext.js
│   │   ├── pages/
│   │   │   ├── Dashboard.js
│   │   │   ├── MarketData.js
│   │   │   ├── FairnessAnalyzer.js
│   │   │   ├── Marketplace.js
│   │   │   ├── Opportunities.js
│   │   │   ├── Schemes.js
│   │   │   └── AIAssistant.js
│   │   ├── services/
│   │   │   ├── api.js
│   │   │   └── mockData.js
│   │   ├── App.js
│   │   ├── App.css
│   │   ├── index.js
│   │   └── index.css
│   └── package.json
│
├── backend/
│   ├── lambda/
│   │   ├── askAI.js
│   │   └── bedrockClient.js
│   ├── serverless-config/
│   │   ├── template.yaml
│   │   └── samconfig.toml
│   └── package.json
│
├── infrastructure-notes.md
├── requirements.md
├── design.md
└── README.md
```

## Quick Start

### Prerequisites

- Node.js 18+ and npm
- AWS CLI v2
- AWS SAM CLI
- AWS Account with Bedrock access

### 1. Backend Setup

```bash
# Navigate to backend
cd fairtrade-assist/backend

# Install dependencies
npm install

# Deploy to AWS
cd serverless-config
sam build
sam deploy --guided
```

Note the API Gateway URL from the deployment output.

### 2. Frontend Setup

```bash
# Navigate to frontend
cd fairtrade-assist/frontend

# Install dependencies
npm install

# Create .env file with your API endpoint
echo "REACT_APP_API_URL=<YOUR_API_GATEWAY_URL>" > .env

# Start development server
npm start
```

The app will open at `http://localhost:3000`

### 3. Deploy Frontend

**Option A: AWS Amplify**
```bash
npm install -g @aws-amplify/cli
amplify init
amplify add hosting
npm run build
amplify publish
```

**Option B: S3 + CloudFront**
```bash
npm run build
aws s3 mb s3://fairtrade-assist-frontend
aws s3 sync build/ s3://fairtrade-assist-frontend --acl public-read
```

## Features

### 1. Product Context Selection
- Select product category, specific product, and location
- Context persists throughout session
- Required for accessing market features

### 2. Market Data
- Current prices (min, modal, max)
- 30-day historical trends with charts
- Data source and timestamp information
- Confidence indicators

### 3. Fairness Analyzer
- Evaluate bid/offer prices against market rates
- Visual indicators (fair/above/below market)
- Negotiation tips for below-market offers
- Regional factor considerations

### 4. Product Marketplace
- List products with contact information
- Discover products from other sellers
- No payment processing (direct contact only)
- Category-based filtering

### 5. Opportunity Discovery
- Nearby market opportunities
- Inter-state trading possibilities
- Export market awareness
- Demand indicators and distance information

### 6. Government Schemes
- Relevant support programs and subsidies
- Eligibility criteria and application processes
- Category-based filtering
- Official links and contact information

### 7. AI Assistant
- Context-aware conversational AI
- Market trend explanations
- Platform feature guidance
- Negotiation and business advice

## Cost Optimization

The system is designed for minimal AWS costs:

- **Bedrock**: ~$0.75/month for 1000 queries
- **Lambda**: Free tier (1M requests/month)
- **API Gateway**: Free tier (1M calls/month)
- **Hosting**: Free tier (Amplify or S3+CloudFront)

**Total estimated cost**: < $1/month for hackathon usage

### Cost Control Features
- Max 1024 tokens per AI response
- 10-second Lambda timeout
- No background processes
- Scales to zero when idle
- Static mock data (no database)

## Security

- No hardcoded AWS credentials
- IAM roles for Lambda execution
- CORS enabled for API Gateway
- Input validation on all endpoints
- Generic error messages (no info disclosure)

## Monitoring

View Lambda logs:
```bash
aws logs tail /aws/lambda/fairtrade-assist-ask-ai --follow
```

Test API endpoint:
```bash
curl -X POST https://<api-url>/prod/ask-ai \
  -H "Content-Type: application/json" \
  -d '{"question": "What affects market prices?", "context": {}}'
```

## Development

### Running Locally

Frontend:
```bash
cd frontend
npm start
```

Backend (requires AWS credentials):
```bash
cd backend/lambda
node -e "require('./askAI').handler({body: JSON.stringify({question: 'test'})})"
```

### Environment Variables

**Frontend (.env)**
```
REACT_APP_API_URL=https://your-api-gateway-url.execute-api.region.amazonaws.com/prod
```

**Backend (Lambda environment)**
```
AWS_REGION=us-east-1
BEDROCK_MODEL_ID=anthropic.claude-3-haiku-20240307-v1:0
MAX_TOKENS=1024
TEMPERATURE=0.7
```

## Troubleshooting

### Bedrock Access Denied
1. Go to AWS Console → Bedrock
2. Request model access for Claude 3 Haiku
3. Wait for approval (~5 minutes)

### CORS Errors
- Verify API Gateway CORS configuration
- Check frontend .env has correct API URL
- Ensure OPTIONS method is enabled

### Lambda Timeout
- Check CloudWatch logs for errors
- Verify Bedrock model ID
- Ensure IAM permissions are correct

## Cleanup

To delete all resources:
```bash
# Delete CloudFormation stack
aws cloudformation delete-stack --stack-name fairtrade-assist-stack

# Delete S3 bucket (if used)
aws s3 rb s3://fairtrade-assist-frontend --force

# Delete Amplify app (if used)
amplify delete
```

## Documentation

- [Infrastructure Notes](infrastructure-notes.md) - Detailed deployment guide
- [Requirements](requirements.md) - Functional requirements
- [Design](design.md) - Architecture and design decisions

## License

This is a hackathon prototype for educational purposes.

## Support

For issues or questions:
1. Check CloudWatch logs for backend errors
2. Review browser console for frontend errors
3. Verify AWS service quotas and limits
4. Ensure Bedrock model access is enabled

## Future Enhancements

- User authentication (AWS Cognito)
- Real market data integration (AGMARKNET API)
- Database for user listings (DynamoDB)
- Mobile app (React Native)
- Multi-language support
- SMS notifications
- Payment gateway integration (for premium features)
