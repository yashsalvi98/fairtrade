# FairTrade Assist - Quick Start Guide

Get FairTrade Assist running in under 30 minutes!

## Prerequisites

Install these tools first:
- Node.js 18+: https://nodejs.org/
- AWS CLI: https://aws.amazon.com/cli/
- AWS SAM CLI: https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/install-sam-cli.html

## Step 1: AWS Setup (10 min)

### Enable Bedrock
1. Login to AWS Console
2. Go to Amazon Bedrock service
3. Click "Model access" → "Manage model access"
4. Enable "Claude 3 Haiku"
5. Wait for approval

### Configure CLI
```bash
aws configure
# Enter your AWS credentials
```

## Step 2: Deploy Backend (5 min)

```bash
cd fairtrade-assist/backend
npm install
cd serverless-config
sam build
sam deploy --guided
```

**Save the API endpoint URL from the output!**

## Step 3: Run Frontend (5 min)

```bash
cd ../../frontend
npm install

# Create .env with your API URL
echo "REACT_APP_API_URL=<YOUR_API_URL>" > .env

npm start
```

Visit http://localhost:3000

## Step 4: Test (5 min)

1. Select: Vegetables → Tomato → Maharashtra → Pune
2. Go to "Ask AI"
3. Ask: "What factors affect market prices?"
4. Verify AI response

## Deploy Frontend (Optional)

### Quick Deploy to S3
```bash
npm run build
aws s3 mb s3://fairtrade-$(date +%s)
aws s3 sync build/ s3://fairtrade-$(date +%s) --acl public-read
```

## Cleanup

```bash
aws cloudformation delete-stack --stack-name fairtrade-assist-stack
```

## Need Help?

See [DEPLOYMENT.md](DEPLOYMENT.md) for detailed instructions.

## Architecture

```
React Frontend → API Gateway → Lambda → Bedrock (Claude 3)
```

## Cost

~$0.75/month for 1000 AI queries (Free Tier covers hosting)

## Features

✅ Market price data and trends
✅ Fairness analysis for bids/offers
✅ AI-powered assistant
✅ Product marketplace
✅ Business opportunities
✅ Government schemes discovery

That's it! You're ready to go! 🚀
