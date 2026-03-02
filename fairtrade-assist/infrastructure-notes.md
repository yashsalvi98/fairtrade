# FairTrade Assist - Infrastructure & Deployment Guide

## Architecture Overview

FairTrade Assist uses a serverless architecture optimized for AWS Free Tier and minimal costs:

```
┌─────────────────┐
│  React Frontend │ (S3 + CloudFront or Amplify)
└────────┬────────┘
         │
         │ HTTPS
         ▼
┌─────────────────┐
│  API Gateway    │ (REST API)
└────────┬────────┘
         │
         │ Invoke
         ▼
┌─────────────────┐
│  Lambda Function│ (Node.js 18)
│   - askAI.js    │
└────────┬────────┘
         │
         │ InvokeModel
         ▼
┌─────────────────┐
│ Amazon Bedrock  │ (Claude 3 Haiku)
└─────────────────┘
```

## AWS Services Used

### 1. Amazon Bedrock
- **Model**: Claude 3 Haiku (anthropic.claude-3-haiku-20240307-v1:0)
- **Purpose**: AI-powered conversational assistant
- **Cost Control**: 
  - Max tokens limited to 1024
  - Temperature set to 0.7
  - No streaming (reduces complexity)
- **Pricing**: Pay-per-use, ~$0.00025 per 1K input tokens, ~$0.00125 per 1K output tokens

### 2. AWS Lambda
- **Runtime**: Node.js 18.x
- **Memory**: 256 MB
- **Timeout**: 10 seconds
- **Concurrency**: Default (scales automatically)
- **Free Tier**: 1M requests/month, 400,000 GB-seconds compute
- **Cost**: Effectively free for hackathon usage

### 3. Amazon API Gateway
- **Type**: REST API
- **Stage**: prod
- **CORS**: Enabled for all origins
- **Free Tier**: 1M API calls/month for 12 months
- **Cost**: $3.50 per million requests after free tier

### 4. AWS Amplify (Frontend Hosting Option 1)
- **Purpose**: Host React frontend with CI/CD
- **Free Tier**: 1000 build minutes/month, 15 GB served/month
- **Cost**: Free for hackathon scope

### 5. Amazon S3 + CloudFront (Frontend Hosting Option 2)
- **S3**: Static website hosting
- **CloudFront**: CDN for fast global delivery
- **Free Tier**: 5 GB S3 storage, 50 GB CloudFront transfer/month
- **Cost**: Minimal to free

## Cost Estimation

### Monthly Cost Breakdown (Hackathon Usage)

| Service | Usage | Cost |
|---------|-------|------|
| Bedrock (Claude Haiku) | 1000 queries × 500 tokens avg | ~$0.75 |
| Lambda | 1000 invocations × 2s avg | $0.00 (Free Tier) |
| API Gateway | 1000 requests | $0.00 (Free Tier) |
| Amplify/S3+CloudFront | Static hosting | $0.00 (Free Tier) |
| **Total** | | **~$0.75/month** |

### Cost Optimization Strategies

1. **Token Limits**: Max 1024 tokens per response
2. **Timeout Control**: 10-second Lambda timeout prevents runaway costs
3. **No Background Jobs**: System scales to zero when idle
4. **Static Data**: Mock market data in S3 (no database costs)
5. **Caching**: Frontend caches responses where appropriate

## Prerequisites

### Required Tools
- AWS CLI v2
- AWS SAM CLI
- Node.js 18+
- npm or yarn
- Git

### AWS Account Setup
1. Create AWS account (Free Tier eligible)
2. Enable Amazon Bedrock access:
   - Go to AWS Console → Bedrock
   - Request model access for Claude 3 Haiku
   - Wait for approval (~5 minutes)

## Deployment Steps

### Step 1: Backend Deployment

```bash
# Navigate to backend directory
cd fairtrade-assist/backend

# Install dependencies
npm install

# Build and deploy using SAM
cd serverless-config
sam build
sam deploy --guided

# Note the API endpoint from outputs
```

During `sam deploy --guided`, provide:
- Stack name: `fairtrade-assist-stack`
- AWS Region: `us-east-1` (or your preferred region)
- Confirm changes: Y
- Allow SAM CLI IAM role creation: Y
- Save arguments to config: Y

### Step 2: Frontend Configuration

```bash
# Navigate to frontend directory
cd fairtrade-assist/frontend

# Create .env file with API endpoint
echo "REACT_APP_API_URL=<YOUR_API_GATEWAY_URL>" > .env

# Example:
# REACT_APP_API_URL=https://abc123xyz.execute-api.us-east-1.amazonaws.com/prod

# Install dependencies
npm install

# Test locally
npm start
```

### Step 3: Frontend Deployment (Option A - AWS Amplify)

```bash
# Install Amplify CLI
npm install -g @aws-amplify/cli

# Initialize Amplify
amplify init

# Add hosting
amplify add hosting
# Choose: Hosting with Amplify Console
# Choose: Manual deployment

# Build and deploy
npm run build
amplify publish
```

### Step 3: Frontend Deployment (Option B - S3 + CloudFront)

```bash
# Build production bundle
npm run build

# Create S3 bucket
aws s3 mb s3://fairtrade-assist-frontend --region us-east-1

# Enable static website hosting
aws s3 website s3://fairtrade-assist-frontend --index-document index.html

# Upload build files
aws s3 sync build/ s3://fairtrade-assist-frontend --acl public-read

# Create CloudFront distribution (optional, for HTTPS and CDN)
# Use AWS Console or CLI to create distribution pointing to S3 bucket
```

## IAM Permissions

### Lambda Execution Role

The Lambda function needs these permissions:

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": [
        "bedrock:InvokeModel"
      ],
      "Resource": [
        "arn:aws:bedrock:us-east-1::foundation-model/anthropic.claude-3-haiku-20240307-v1:0"
      ]
    },
    {
      "Effect": "Allow",
      "Action": [
        "logs:CreateLogGroup",
        "logs:CreateLogStream",
        "logs:PutLogEvents"
      ],
      "Resource": "arn:aws:logs:*:*:*"
    }
  ]
}
```

This is automatically created by SAM template.

## Security Best Practices

1. **No Hardcoded Credentials**: Use IAM roles attached to Lambda
2. **CORS Configuration**: Restrict origins in production
3. **API Rate Limiting**: Configure in API Gateway if needed
4. **Input Validation**: Implemented in Lambda handler
5. **Error Handling**: Generic error messages to prevent information disclosure

## Monitoring & Debugging

### CloudWatch Logs

```bash
# View Lambda logs
aws logs tail /aws/lambda/fairtrade-assist-ask-ai --follow

# View API Gateway logs (if enabled)
aws logs tail API-Gateway-Execution-Logs_<api-id>/prod --follow
```

### Testing the API

```bash
# Test AI endpoint
curl -X POST https://<your-api-gateway-url>/prod/ask-ai \
  -H "Content-Type: application/json" \
  -d '{
    "question": "What factors affect market prices?",
    "context": {
      "product": "Tomato",
      "category": "vegetables",
      "location": {
        "state": "Maharashtra",
        "district": "Pune"
      }
    }
  }'
```

## Troubleshooting

### Issue: Bedrock Access Denied

**Solution**: 
1. Go to AWS Console → Bedrock
2. Click "Model access" in left sidebar
3. Request access to Claude 3 Haiku
4. Wait for approval

### Issue: Lambda Timeout

**Solution**: 
- Check CloudWatch logs for errors
- Verify Bedrock model ID is correct
- Ensure network connectivity to Bedrock

### Issue: CORS Errors

**Solution**:
- Verify API Gateway CORS configuration
- Check that frontend is using correct API URL
- Ensure OPTIONS method is enabled

### Issue: High Costs

**Solution**:
- Check CloudWatch metrics for unexpected invocations
- Verify MAX_TOKENS environment variable is set
- Review Lambda timeout settings
- Check for infinite loops or retry logic

## Cleanup (After Hackathon)

To avoid any charges:

```bash
# Delete CloudFormation stack
aws cloudformation delete-stack --stack-name fairtrade-assist-stack

# Delete S3 bucket (if used)
aws s3 rb s3://fairtrade-assist-frontend --force

# Delete Amplify app (if used)
amplify delete
```

## Production Considerations

For production deployment beyond hackathon:

1. **Authentication**: Add Cognito user pools
2. **Database**: Add DynamoDB for user data and listings
3. **API Security**: Add API keys or JWT validation
4. **Monitoring**: Set up CloudWatch alarms
5. **Backup**: Enable S3 versioning and backups
6. **CDN**: Use CloudFront for frontend
7. **Domain**: Configure custom domain with Route 53
8. **SSL**: Use ACM for SSL certificates

## Support Resources

- [AWS SAM Documentation](https://docs.aws.amazon.com/serverless-application-model/)
- [Amazon Bedrock Documentation](https://docs.aws.amazon.com/bedrock/)
- [AWS Lambda Documentation](https://docs.aws.amazon.com/lambda/)
- [React Deployment Guide](https://create-react-app.dev/docs/deployment/)
