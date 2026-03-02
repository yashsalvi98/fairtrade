# FairTrade Assist - Step-by-Step Deployment Guide

This guide walks you through deploying FairTrade Assist from scratch.

## Prerequisites Checklist

- [ ] AWS Account created
- [ ] AWS CLI v2 installed and configured
- [ ] AWS SAM CLI installed
- [ ] Node.js 18+ installed
- [ ] npm installed
- [ ] Git installed (for version control)

## Part 1: AWS Account Setup (15 minutes)

### Step 1.1: Create AWS Account
1. Go to https://aws.amazon.com
2. Click "Create an AWS Account"
3. Follow the registration process
4. Add payment method (required but won't be charged with Free Tier)

### Step 1.2: Enable Amazon Bedrock Access
1. Log into AWS Console
2. Search for "Bedrock" in the services search
3. Click "Model access" in the left sidebar
4. Click "Manage model access"
5. Check the box for "Claude 3 Haiku"
6. Click "Request model access"
7. Wait 5-10 minutes for approval (usually instant)

### Step 1.3: Configure AWS CLI
```bash
# Configure AWS credentials
aws configure

# Enter when prompted:
# AWS Access Key ID: [Your access key]
# AWS Secret Access Key: [Your secret key]
# Default region name: us-east-1
# Default output format: json
```

To get access keys:
1. AWS Console → IAM → Users → Your user
2. Security credentials tab
3. Create access key → CLI
4. Copy the keys (save them securely!)

## Part 2: Backend Deployment (10 minutes)

### Step 2.1: Install Backend Dependencies
```bash
cd fairtrade-assist/backend
npm install
```

### Step 2.2: Deploy with SAM
```bash
cd serverless-config
sam build
```

Expected output:
```
Build Succeeded

Built Artifacts  : .aws-sam/build
Built Template   : .aws-sam/build/template.yaml
```

### Step 2.3: Deploy to AWS
```bash
sam deploy --guided
```

Answer the prompts:
```
Stack Name [fairtrade-assist-stack]: fairtrade-assist-stack
AWS Region [us-east-1]: us-east-1
Confirm changes before deploy [Y/n]: Y
Allow SAM CLI IAM role creation [Y/n]: Y
Disable rollback [y/N]: N
AskAIFunction may not have authorization defined, Is this okay? [y/N]: y
Save arguments to configuration file [Y/n]: Y
SAM configuration file [samconfig.toml]: samconfig.toml
SAM configuration environment [default]: default
```

### Step 2.4: Note Your API Endpoint
After deployment completes, you'll see:
```
Outputs
-------
Key                 ApiEndpoint
Description         API Gateway endpoint URL
Value               https://abc123xyz.execute-api.us-east-1.amazonaws.com/prod
```

**IMPORTANT**: Copy this URL - you'll need it for frontend configuration!

### Step 2.5: Test the Backend
```bash
# Replace <API_URL> with your actual endpoint
curl -X POST <API_URL>/ask-ai \
  -H "Content-Type: application/json" \
  -d '{"question": "What is FairTrade Assist?", "context": {}}'
```

Expected response:
```json
{
  "answer": "FairTrade Assist is a platform...",
  "context": {},
  "timestamp": "2024-..."
}
```

## Part 3: Frontend Setup (5 minutes)

### Step 3.1: Install Frontend Dependencies
```bash
cd ../../frontend
npm install
```

### Step 3.2: Configure API Endpoint
Create a `.env` file in the frontend directory:
```bash
# Replace with your actual API Gateway URL from Step 2.4
echo "REACT_APP_API_URL=https://abc123xyz.execute-api.us-east-1.amazonaws.com/prod" > .env
```

### Step 3.3: Test Locally
```bash
npm start
```

Your browser should open to `http://localhost:3000`

Test the application:
1. Select a product category (e.g., "Vegetables")
2. Select a product (e.g., "Tomato")
3. Select state and district
4. Navigate to "Ask AI" and ask a question
5. Verify you get a response from Bedrock

## Part 4: Frontend Deployment (10 minutes)

Choose ONE of the following options:

### Option A: Deploy with AWS Amplify (Recommended)

#### Step A.1: Install Amplify CLI
```bash
npm install -g @aws-amplify/cli
```

#### Step A.2: Initialize Amplify
```bash
amplify init
```

Answer the prompts:
```
Enter a name for the project: fairtradeassist
Initialize the project with the above configuration? Y
Select the authentication method: AWS profile
Please choose the profile you want to use: default
```

#### Step A.3: Add Hosting
```bash
amplify add hosting
```

Choose:
```
Select the plugin module to execute: Hosting with Amplify Console
Choose a type: Manual deployment
```

#### Step A.4: Build and Deploy
```bash
npm run build
amplify publish
```

Your app will be deployed and you'll get a URL like:
```
https://dev.d1234abcd5678.amplifyapp.com
```

### Option B: Deploy with S3 + CloudFront

#### Step B.1: Build Production Bundle
```bash
npm run build
```

#### Step B.2: Create S3 Bucket
```bash
# Choose a unique bucket name
BUCKET_NAME="fairtrade-assist-$(date +%s)"
aws s3 mb s3://$BUCKET_NAME --region us-east-1
```

#### Step B.3: Configure Static Website Hosting
```bash
aws s3 website s3://$BUCKET_NAME \
  --index-document index.html \
  --error-document index.html
```

#### Step B.4: Upload Files
```bash
aws s3 sync build/ s3://$BUCKET_NAME --acl public-read
```

#### Step B.5: Get Website URL
```bash
echo "http://$BUCKET_NAME.s3-website-us-east-1.amazonaws.com"
```

## Part 5: Verification (5 minutes)

### Test All Features

1. **Dashboard**: Complete product context selection
2. **Market Data**: View prices and trends chart
3. **Fairness Analyzer**: Enter a price and get analysis
4. **Marketplace**: View listings and create form
5. **Opportunities**: View business opportunities
6. **Schemes**: Browse government schemes
7. **AI Assistant**: Ask questions and get AI responses

### Check AWS Resources

```bash
# List Lambda functions
aws lambda list-functions --query 'Functions[?contains(FunctionName, `fairtrade`)].FunctionName'

# Check API Gateway
aws apigateway get-rest-apis --query 'items[?name==`fairtrade-assist-api`]'

# View recent Lambda logs
aws logs tail /aws/lambda/fairtrade-assist-ask-ai --since 10m
```

## Part 6: Cost Monitoring

### Set Up Billing Alert

1. AWS Console → Billing Dashboard
2. Budgets → Create budget
3. Choose "Zero spend budget" or set to $5
4. Enter your email for alerts

### Monitor Usage

```bash
# Check Lambda invocations (last 7 days)
aws cloudwatch get-metric-statistics \
  --namespace AWS/Lambda \
  --metric-name Invocations \
  --dimensions Name=FunctionName,Value=fairtrade-assist-ask-ai \
  --start-time $(date -u -d '7 days ago' +%Y-%m-%dT%H:%M:%S) \
  --end-time $(date -u +%Y-%m-%dT%H:%M:%S) \
  --period 86400 \
  --statistics Sum
```

## Troubleshooting

### Issue: SAM deploy fails with "Unable to upload artifact"

**Solution**: Create an S3 bucket for SAM:
```bash
aws s3 mb s3://fairtrade-sam-artifacts-$(date +%s)
sam deploy --guided --s3-bucket fairtrade-sam-artifacts-XXXXX
```

### Issue: Bedrock returns "AccessDeniedException"

**Solution**: 
1. Verify model access is enabled (Part 1, Step 1.2)
2. Check IAM role has bedrock:InvokeModel permission
3. Wait a few minutes after requesting access

### Issue: Frontend shows "Network Error"

**Solution**:
1. Check .env file has correct API URL
2. Verify API Gateway is deployed: `aws apigateway get-rest-apis`
3. Test API directly with curl (Step 2.5)
4. Check browser console for CORS errors

### Issue: "Module not found" errors

**Solution**:
```bash
# Backend
cd backend
rm -rf node_modules package-lock.json
npm install

# Frontend
cd frontend
rm -rf node_modules package-lock.json
npm install
```

### Issue: High AWS costs

**Solution**:
1. Check CloudWatch metrics for unexpected invocations
2. Verify Lambda timeout is 10 seconds
3. Check for infinite loops in code
4. Delete stack if not in use: `aws cloudformation delete-stack --stack-name fairtrade-assist-stack`

## Cleanup Instructions

When you're done with the hackathon:

```bash
# Delete CloudFormation stack (backend)
aws cloudformation delete-stack --stack-name fairtrade-assist-stack

# Delete S3 bucket (if used for frontend)
aws s3 rb s3://your-bucket-name --force

# Delete Amplify app (if used)
amplify delete

# Verify deletion
aws cloudformation describe-stacks --stack-name fairtrade-assist-stack
# Should return: "Stack with id fairtrade-assist-stack does not exist"
```

## Next Steps

1. **Custom Domain**: Configure Route 53 and CloudFront
2. **Authentication**: Add AWS Cognito for user management
3. **Database**: Add DynamoDB for persistent data
4. **Monitoring**: Set up CloudWatch dashboards
5. **CI/CD**: Configure GitHub Actions or AWS CodePipeline

## Support Resources

- AWS Free Tier: https://aws.amazon.com/free/
- AWS SAM Docs: https://docs.aws.amazon.com/serverless-application-model/
- Bedrock Docs: https://docs.aws.amazon.com/bedrock/
- React Deployment: https://create-react-app.dev/docs/deployment/

## Success Checklist

- [ ] Backend deployed successfully
- [ ] API endpoint returns valid responses
- [ ] Frontend runs locally
- [ ] Frontend deployed to AWS
- [ ] All features working end-to-end
- [ ] AI Assistant responds correctly
- [ ] Billing alert configured
- [ ] Costs under $1/month

Congratulations! Your FairTrade Assist platform is now live! 🎉
