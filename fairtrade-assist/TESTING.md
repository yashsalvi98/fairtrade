# FairTrade Assist - Testing Guide

## Testing Strategy

This project uses a combination of manual testing and automated testing approaches suitable for a hackathon prototype.

## Manual Testing Checklist

### Frontend Testing

#### 1. Dashboard - Product Context Selection
- [ ] Page loads without errors
- [ ] Category dropdown shows all categories
- [ ] Selecting category enables product dropdown
- [ ] Product dropdown shows correct products for category
- [ ] Selecting product enables state dropdown
- [ ] State dropdown shows all Indian states
- [ ] Selecting state enables district dropdown
- [ ] District dropdown shows districts for selected state
- [ ] Success message appears when all fields selected
- [ ] Quick actions appear after context complete
- [ ] Context persists when navigating to other pages

#### 2. Market Data Page
- [ ] Shows warning if context incomplete
- [ ] Displays current prices (min, modal, max)
- [ ] Shows price trend chart
- [ ] Chart displays 30 days of data
- [ ] Data source and timestamp visible
- [ ] Confidence level displayed
- [ ] Responsive on mobile devices

#### 3. Fairness Analyzer
- [ ] Shows warning if context incomplete
- [ ] Price input accepts numbers only
- [ ] Validation for empty/invalid input
- [ ] Analysis button disabled when loading
- [ ] Results show verdict (fair/above/below)
- [ ] Explanation text is clear
- [ ] Negotiation tips appear for below-market prices
- [ ] Regional factors displayed
- [ ] Color coding matches verdict

#### 4. AI Assistant
- [ ] Chat interface loads correctly
- [ ] Suggested questions displayed initially
- [ ] Clicking suggestion fills input
- [ ] Question input accepts text
- [ ] Send button disabled when empty
- [ ] Loading indicator shows while processing
- [ ] AI response appears in chat
- [ ] Messages alternate user/assistant styling
- [ ] Scroll works for long conversations
- [ ] Error handling for failed requests

#### 5. Marketplace
- [ ] Listings display correctly
- [ ] Create listing button toggles form
- [ ] Form validation works
- [ ] All required fields marked
- [ ] Contact information displayed
- [ ] No payment processing mentioned
- [ ] Warning about direct contact shown

#### 6. Opportunities
- [ ] Three types of opportunities shown
- [ ] Icons display correctly
- [ ] Distance information visible
- [ ] Demand indicators color-coded
- [ ] Tips section helpful
- [ ] Context-aware message when incomplete

#### 7. Government Schemes
- [ ] Schemes display in cards
- [ ] Category filter works
- [ ] All categories accessible
- [ ] Eligibility criteria clear
- [ ] Application process explained
- [ ] Official links work
- [ ] Warning about verification shown

### Backend Testing

#### 1. Lambda Function - askAI

**Test 1: Valid Request**
```bash
curl -X POST https://<API_URL>/prod/ask-ai \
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

Expected: 200 OK with AI response

**Test 2: Missing Question**
```bash
curl -X POST https://<API_URL>/prod/ask-ai \
  -H "Content-Type: application/json" \
  -d '{
    "context": {}
  }'
```

Expected: 400 Bad Request

**Test 3: Empty Question**
```bash
curl -X POST https://<API_URL>/prod/ask-ai \
  -H "Content-Type: application/json" \
  -d '{
    "question": "",
    "context": {}
  }'
```

Expected: 400 Bad Request

**Test 4: No Context**
```bash
curl -X POST https://<API_URL>/prod/ask-ai \
  -H "Content-Type: application/json" \
  -d '{
    "question": "Tell me about fair trade"
  }'
```

Expected: 200 OK (context optional)

**Test 5: CORS Preflight**
```bash
curl -X OPTIONS https://<API_URL>/prod/ask-ai \
  -H "Origin: http://localhost:3000" \
  -H "Access-Control-Request-Method: POST"
```

Expected: 200 OK with CORS headers

### Integration Testing

#### End-to-End User Flow

**Scenario 1: New User Journey**
1. Open application
2. Select: Vegetables → Tomato → Maharashtra → Pune
3. Navigate to Market Data
4. Verify prices display
5. Navigate to Fairness Analyzer
6. Enter price: 2500
7. Click Analyze
8. Verify fair/unfair verdict
9. Navigate to AI Assistant
10. Ask: "How can I get better prices?"
11. Verify AI response received
12. Check response is relevant

**Scenario 2: Marketplace Flow**
1. Complete product context
2. Navigate to Marketplace
3. Click "Create Listing"
4. Fill all fields
5. Submit form
6. Verify success message
7. View existing listings
8. Verify contact info visible

**Scenario 3: Opportunity Discovery**
1. Complete product context
2. Navigate to Opportunities
3. Verify three types shown
4. Check nearby opportunities
5. Check interstate opportunities
6. Check export opportunities
7. Verify demand indicators

### Performance Testing

#### Frontend Performance
- [ ] Initial page load < 3 seconds
- [ ] Navigation between pages < 500ms
- [ ] Chart rendering < 1 second
- [ ] No console errors
- [ ] No memory leaks (check DevTools)

#### Backend Performance
```bash
# Test Lambda cold start
time curl -X POST https://<API_URL>/prod/ask-ai \
  -H "Content-Type: application/json" \
  -d '{"question": "test", "context": {}}'

# Expected: < 5 seconds (cold start)
# Expected: < 2 seconds (warm)
```

#### Load Testing (Optional)
```bash
# Install Apache Bench
# Test 100 requests, 10 concurrent
ab -n 100 -c 10 -p request.json -T application/json \
  https://<API_URL>/prod/ask-ai
```

### Security Testing

#### Input Validation
- [ ] SQL injection attempts rejected
- [ ] XSS attempts sanitized
- [ ] Large payloads rejected
- [ ] Invalid JSON rejected
- [ ] Special characters handled

#### API Security
- [ ] HTTPS enforced
- [ ] CORS configured correctly
- [ ] No sensitive data in responses
- [ ] Error messages don't leak info
- [ ] Rate limiting works (if enabled)

### Mobile Testing

#### Responsive Design
- [ ] Test on iPhone (Safari)
- [ ] Test on Android (Chrome)
- [ ] Test on tablet
- [ ] Navigation menu accessible
- [ ] Forms usable on mobile
- [ ] Charts render correctly
- [ ] Text readable without zoom

### Browser Compatibility

- [ ] Chrome (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest)
- [ ] Edge (latest)
- [ ] Mobile Safari
- [ ] Mobile Chrome

## Automated Testing (Future)

### Frontend Unit Tests

```javascript
// Example test structure (not implemented)
describe('ProductContext', () => {
  test('updates context correctly', () => {
    // Test context updates
  });
  
  test('validates complete context', () => {
    // Test validation logic
  });
});

describe('FairnessAnalyzer', () => {
  test('calculates deviation correctly', () => {
    // Test calculation logic
  });
  
  test('shows negotiation tips for low prices', () => {
    // Test conditional rendering
  });
});
```

### Backend Unit Tests

```javascript
// Example test structure (not implemented)
describe('askAI handler', () => {
  test('returns 400 for missing question', async () => {
    // Test validation
  });
  
  test('calls Bedrock with correct params', async () => {
    // Test Bedrock integration
  });
  
  test('handles Bedrock errors gracefully', async () => {
    // Test error handling
  });
});
```

### Integration Tests

```javascript
// Example test structure (not implemented)
describe('End-to-end AI flow', () => {
  test('user can ask question and get response', async () => {
    // Test full flow
  });
});
```

## Monitoring & Logging

### CloudWatch Logs

```bash
# View Lambda logs
aws logs tail /aws/lambda/fairtrade-assist-ask-ai --follow

# Filter for errors
aws logs filter-log-events \
  --log-group-name /aws/lambda/fairtrade-assist-ask-ai \
  --filter-pattern "ERROR"

# View API Gateway logs (if enabled)
aws logs tail API-Gateway-Execution-Logs_<api-id>/prod --follow
```

### CloudWatch Metrics

```bash
# Lambda invocations (last hour)
aws cloudwatch get-metric-statistics \
  --namespace AWS/Lambda \
  --metric-name Invocations \
  --dimensions Name=FunctionName,Value=fairtrade-assist-ask-ai \
  --start-time $(date -u -d '1 hour ago' +%Y-%m-%dT%H:%M:%S) \
  --end-time $(date -u +%Y-%m-%dT%H:%M:%S) \
  --period 300 \
  --statistics Sum

# Lambda errors
aws cloudwatch get-metric-statistics \
  --namespace AWS/Lambda \
  --metric-name Errors \
  --dimensions Name=FunctionName,Value=fairtrade-assist-ask-ai \
  --start-time $(date -u -d '1 hour ago' +%Y-%m-%dT%H:%M:%S) \
  --end-time $(date -u +%Y-%m-%dT%H:%M:%S) \
  --period 300 \
  --statistics Sum

# Lambda duration
aws cloudwatch get-metric-statistics \
  --namespace AWS/Lambda \
  --metric-name Duration \
  --dimensions Name=FunctionName,Value=fairtrade-assist-ask-ai \
  --start-time $(date -u -d '1 hour ago' +%Y-%m-%dT%H:%M:%S) \
  --end-time $(date -u +%Y-%m-%dT%H:%M:%S) \
  --period 300 \
  --statistics Average,Maximum
```

## Bug Reporting Template

When you find a bug, document it:

```markdown
### Bug: [Short description]

**Severity**: Critical / High / Medium / Low

**Steps to Reproduce**:
1. Go to...
2. Click on...
3. Enter...
4. See error

**Expected Behavior**:
[What should happen]

**Actual Behavior**:
[What actually happens]

**Screenshots**:
[If applicable]

**Environment**:
- Browser: Chrome 120
- OS: Windows 11
- Device: Desktop
- API URL: https://...

**Console Errors**:
```
[Paste any console errors]
```

**Additional Context**:
[Any other relevant information]
```

## Test Results Documentation

### Test Run: [Date]

| Test Category | Tests Run | Passed | Failed | Notes |
|--------------|-----------|--------|--------|-------|
| Frontend UI | 30 | 28 | 2 | Mobile chart issue |
| Backend API | 10 | 10 | 0 | All passing |
| Integration | 5 | 5 | 0 | All passing |
| Performance | 3 | 3 | 0 | Within limits |
| Security | 8 | 8 | 0 | All passing |

**Overall Status**: ✅ Ready for Demo

**Known Issues**:
1. Chart rendering slow on mobile - Low priority
2. Long AI responses overflow on small screens - Medium priority

**Next Steps**:
1. Fix mobile chart performance
2. Add text truncation for long responses
3. Add loading skeletons

## Pre-Demo Checklist

Before presenting:
- [ ] All features tested and working
- [ ] No console errors
- [ ] API endpoint configured correctly
- [ ] Sample data looks realistic
- [ ] AI responses are relevant
- [ ] Mobile view tested
- [ ] Backup plan if API fails
- [ ] Screenshots/video recorded
- [ ] Demo script prepared
- [ ] Questions anticipated

## Success Criteria

The system is ready when:
1. ✅ All core features work end-to-end
2. ✅ AI Assistant provides relevant responses
3. ✅ No critical bugs
4. ✅ Performance is acceptable
5. ✅ Mobile experience is usable
6. ✅ Costs are under budget
7. ✅ Documentation is complete
8. ✅ Deployment is reproducible

## Testing Tools

### Recommended Tools
- Chrome DevTools (debugging)
- React Developer Tools (component inspection)
- Postman (API testing)
- curl (command-line API testing)
- AWS CloudWatch (monitoring)
- Lighthouse (performance audit)

### Optional Tools
- Jest (unit testing)
- React Testing Library (component testing)
- Cypress (E2E testing)
- Apache Bench (load testing)
- OWASP ZAP (security testing)
