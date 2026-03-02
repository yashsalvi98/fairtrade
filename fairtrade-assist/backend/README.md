# FairTrade Assist - Backend

AWS Lambda functions for FairTrade Assist platform.

## Structure

```
backend/
├── lambda/
│   ├── askAI.js           # Main Lambda handler
│   ├── bedrockClient.js   # Amazon Bedrock integration
│   └── package.json       # Lambda dependencies
├── serverless-config/
│   ├── template.yaml      # SAM template
│   └── samconfig.toml     # SAM configuration
└── package.json           # Build dependencies
```

## Prerequisites

- AWS CLI configured
- AWS SAM CLI installed
- Node.js 18+
- Amazon Bedrock access enabled

## Deployment

### Quick Deploy

```bash
cd serverless-config
sam build
sam deploy --guided
```

### Manual Deploy

```bash
# Install dependencies
cd lambda
npm install

# Build
cd ../serverless-config
sam build

# Deploy
sam deploy \
  --stack-name fairtrade-assist-stack \
  --region us-east-1 \
  --capabilities CAPABILITY_IAM \
  --resolve-s3
```

## Environment Variables

Set in `template.yaml`:

- `AWS_REGION`: AWS region (default: us-east-1)
- `BEDROCK_MODEL_ID`: Bedrock model ID (default: Claude 3 Haiku)
- `MAX_TOKENS`: Maximum response tokens (default: 1024)
- `TEMPERATURE`: Model temperature (default: 0.7)

## API Endpoints

### POST /ask-ai

Ask AI assistant a question.

**Request:**
```json
{
  "question": "What factors affect market prices?",
  "context": {
    "product": "Tomato",
    "category": "vegetables",
    "location": {
      "state": "Maharashtra",
      "district": "Pune"
    }
  }
}
```

**Response:**
```json
{
  "answer": "Market prices are affected by...",
  "context": {...},
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

## Testing

```bash
# Test locally (requires AWS credentials)
sam local invoke AskAIFunction -e events/test-event.json

# Test deployed endpoint
curl -X POST https://<api-url>/prod/ask-ai \
  -H "Content-Type: application/json" \
  -d '{"question": "test", "context": {}}'
```

## Monitoring

```bash
# View logs
aws logs tail /aws/lambda/fairtrade-assist-ask-ai --follow

# View metrics
aws cloudwatch get-metric-statistics \
  --namespace AWS/Lambda \
  --metric-name Invocations \
  --dimensions Name=FunctionName,Value=fairtrade-assist-ask-ai \
  --start-time $(date -u -d '1 hour ago' +%Y-%m-%dT%H:%M:%S) \
  --end-time $(date -u +%Y-%m-%dT%H:%M:%S) \
  --period 300 \
  --statistics Sum
```

## Cleanup

```bash
aws cloudformation delete-stack --stack-name fairtrade-assist-stack
```

## IAM Permissions Required

The Lambda function needs:
- `bedrock:InvokeModel` on Claude 3 Haiku model
- `logs:CreateLogGroup`, `logs:CreateLogStream`, `logs:PutLogEvents`

These are automatically configured by the SAM template.

## Cost Optimization

- Lambda timeout: 10 seconds (prevents runaway costs)
- Max tokens: 1024 (limits Bedrock costs)
- No provisioned concurrency (scales to zero)
- CloudWatch log retention: 7 days (configurable)

## Troubleshooting

### Bedrock Access Denied
Enable model access in AWS Console → Bedrock → Model access

### Lambda Timeout
Check CloudWatch logs for errors. Increase timeout if needed in template.yaml.

### CORS Errors
Verify CORS configuration in template.yaml API Gateway section.

## Development

### Local Testing

```bash
# Install dependencies
cd lambda
npm install

# Run handler locally (mock event)
node -e "
const handler = require('./askAI').handler;
handler({
  body: JSON.stringify({
    question: 'test',
    context: {}
  })
}).then(console.log);
"
```

### Update Dependencies

```bash
cd lambda
npm update
npm audit fix
```

## Security

- No hardcoded credentials
- IAM role-based access
- Input validation
- Error message sanitization
- HTTPS only (API Gateway)

## Support

See main [README.md](../README.md) for more information.
