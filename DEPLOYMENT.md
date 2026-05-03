# WorkOrder Pro - Deployment Guide

## Pre-Deployment Checklist

- [ ] All tests passing
- [ ] No console errors
- [ ] Environment variables configured
- [ ] API endpoints configured
- [ ] Database migrations ready
- [ ] Security review completed
- [ ] Performance optimized
- [ ] Analytics integrated
- [ ] Error monitoring enabled
- [ ] Backup plan established

---

## Building for Production

### Production Build

```bash
# Build the project
npm run build

# Output will be in the 'dist' folder
# All files are minified and optimized
```

### Preview Production Build

```bash
# Build and preview locally
npm run build
npm run preview

# Visit http://localhost:4173 to preview
```

---

## Deployment Platforms

### Option 1: Vercel (Recommended for Vite)

1. **Connect Repository**
   ```bash
   npm i -g vercel
   vercel
   ```

2. **Configure Environment**
   - Add environment variables in Vercel dashboard
   - VITE_API_URL
   - VITE_API_TIMEOUT

3. **Deploy**
   - Vercel auto-deploys on git push

### Option 2: Netlify

1. **Connect Repository**
   - Connect GitHub/GitLab to Netlify

2. **Build Settings**
   - Build command: `npm run build`
   - Publish directory: `dist`

3. **Environment Variables**
   - Set in Netlify UI
   - Mirror .env variables

4. **Deploy**
   - Automatic on git push

### Option 3: Docker

1. **Create Dockerfile**

```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=0 /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

2. **Build Docker Image**
```bash
docker build -t workorder-pro .
```

3. **Run Container**
```bash
docker run -p 80:80 workorder-pro
```

### Option 4: AWS S3 + CloudFront

1. **Build Project**
```bash
npm run build
```

2. **Upload to S3**
```bash
aws s3 sync dist/ s3://your-bucket-name/
```

3. **Create CloudFront Distribution**
   - Set S3 bucket as origin
   - Configure caching
   - Set SSL certificate

### Option 5: Traditional Server (Apache/Nginx)

1. **Build Project**
```bash
npm run build
```

2. **Deploy to Server**
```bash
scp -r dist/* user@server:/var/www/workorder-pro/
```

3. **Nginx Configuration**
```nginx
server {
    listen 80;
    server_name example.com;

    root /var/www/workorder-pro;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    # Cache assets
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    # Redirect HTTP to HTTPS
    if ($scheme != "https") {
        return 301 https://$server_name$request_uri;
    }
}
```

---

## Environment Configuration

### Production Environment Variables

Create `.env.production`:

```env
# API Configuration
VITE_API_URL=https://api.example.com/api
VITE_API_TIMEOUT=30000

# Features
VITE_ENABLE_NOTIFICATIONS=true
VITE_ENABLE_ANALYTICS=true

# Environment
VITE_APP_VERSION=1.0.0
VITE_ENVIRONMENT=production
```

### Security Headers

Set on server:

```
X-Content-Type-Options: nosniff
X-Frame-Options: SAMEORIGIN
X-XSS-Protection: 1; mode=block
Strict-Transport-Security: max-age=31536000; includeSubDomains
Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline'
Referrer-Policy: strict-origin-when-cross-origin
```

---

## Performance Optimization

### Code Splitting

The app already uses lazy loading:
- Routes split automatically
- Components load on demand

### Bundle Analysis

```bash
# Analyze bundle size
npm install -D vite-plugin-visualizer
# Then configure in vite.config.ts
```

### Caching Strategy

- Static assets: 1 year cache
- HTML: No cache (always fresh)
- API responses: Configure per endpoint

### Image Optimization

- Use WebP format
- Compress images before upload
- Use responsive images

---

## Monitoring & Maintenance

### Error Tracking

Setup error monitoring (e.g., Sentry):

```typescript
// In main.tsx
import * as Sentry from "@sentry/react";

Sentry.init({
  dsn: "https://your-key@sentry.io/your-project",
  environment: import.meta.env.VITE_ENVIRONMENT,
});
```

### Analytics

Implement tracking (e.g., Google Analytics):

```typescript
// In App.tsx
useEffect(() => {
  gtag.pageview({
    page_path: location.pathname,
    page_title: document.title,
  });
}, [location]);
```

### Logging

Setup centralized logging:

```typescript
// In production, send logs to server
const log = (level, message, data) => {
  if (import.meta.env.PROD) {
    fetch('/api/logs', {
      method: 'POST',
      body: JSON.stringify({ level, message, data }),
    });
  }
};
```

### Health Checks

Setup monitoring endpoints:

```typescript
// Backend endpoint
GET /api/health
```

---

## Database & API Integration

### Replacing Mock Data

1. **Create API Layer**

```typescript
// src/api/client.ts
const API_URL = import.meta.env.VITE_API_URL;

export const apiClient = {
  async getWorkOrders() {
    const response = await fetch(`${API_URL}/work-orders`);
    return response.json();
  },
  // Add other endpoints
};
```

2. **Update Store**

```typescript
// In appStore.ts
const fetchData = async () => {
  const orders = await apiClient.getWorkOrders();
  set({ workOrders: orders });
};
```

### API Endpoints Required

```
GET    /api/auth/me
POST   /api/auth/login
POST   /api/auth/logout

GET    /api/departments
POST   /api/departments
PUT    /api/departments/:id
DELETE /api/departments/:id

GET    /api/work-orders
POST   /api/work-orders
PUT    /api/work-orders/:id
DELETE /api/work-orders/:id

GET    /api/users
POST   /api/users
PUT    /api/users/:id
DELETE /api/users/:id

GET    /api/issues
POST   /api/issues
PUT    /api/issues/:id
DELETE /api/issues/:id

GET    /api/assignments
PUT    /api/assignments/:id

POST   /api/progress-notes
```

---

## Testing

### Unit Tests

```bash
npm install -D vitest @testing-library/react
npm run test
```

### E2E Tests

```bash
npm install -D cypress
npm run cypress:open
```

### Performance Tests

```bash
npm run build --report
# Analyze with lighthouse
```

---

## Scaling Considerations

### Load Balancing

- Deploy multiple instances
- Use load balancer (nginx, HAProxy)
- Implement session management

### Caching Layer

- Add Redis for API response caching
- Implement browser caching
- Use CDN for static assets

### Database Optimization

- Add indexes to frequently queried fields
- Implement query pagination
- Use connection pooling

### Real-time Features

- Implement WebSocket for live updates
- Add message queue for notifications
- Use pub/sub for real-time sync

---

## Disaster Recovery

### Backup Strategy

- Daily database backups
- Incremental backups
- Store in separate region
- Test restore procedures regularly

### Rollback Plan

- Keep previous version available
- Document deployment process
- Practice rollback procedure
- Maintain version history

### Incident Response

1. Assess impact
2. Notify stakeholders
3. Implement fix
4. Test thoroughly
5. Deploy fix
6. Monitor closely
7. Post-mortem analysis

---

## Security Considerations

### SSL/TLS

- Force HTTPS everywhere
- Use strong certificates
- Implement HSTS
- Regular certificate renewal

### API Security

- Implement API authentication
- Rate limiting
- Input validation
- SQL injection prevention
- CORS configuration

### Data Protection

- Encrypt sensitive data at rest
- Use secure transport
- Implement access controls
- Regular security audits

### Dependency Security

```bash
# Check for vulnerabilities
npm audit
npm audit fix
```

---

## Maintenance Tasks

### Regular Tasks
- Monitor error logs
- Check performance metrics
- Review security alerts
- Update dependencies monthly
- Backup database daily

### Quarterly Tasks
- Security audit
- Performance review
- Load testing
- Capacity planning
- Documentation update

### Annual Tasks
- Major version upgrades
- Complete security review
- Disaster recovery test
- Architecture review
- Roadmap planning

---

## Support & Troubleshooting

### Common Issues

**High Memory Usage**
- Check for memory leaks
- Optimize large data sets
- Implement pagination

**Slow API Responses**
- Add database indexes
- Implement caching
- Optimize queries
- Add CDN

**Build Failures**
- Clear node_modules and reinstall
- Check Node.js version
- Review build logs
- Check environment variables

---

## Useful Commands

```bash
# Development
npm run dev              # Start dev server

# Production
npm run build            # Build for production
npm run build --report   # Build with analysis
npm run preview          # Preview production build

# Code Quality
npm run lint             # Run ESLint
npm run lint --fix       # Auto-fix issues
npm run type-check       # TypeScript check

# Testing
npm run test             # Run tests
npm run test:watch       # Watch mode
npm run test:coverage    # Coverage report

# Docker
docker build -t workorder-pro .
docker run -p 80:80 workorder-pro
```

---

## Resources

- [Vite Deployment Guide](https://vite.dev/guide/static-deploy.html)
- [Vercel Documentation](https://vercel.com/docs)
- [Netlify Documentation](https://docs.netlify.com)
- [AWS S3 & CloudFront](https://aws.amazon.com/)
- [Docker Documentation](https://docs.docker.com/)

---

## Contact & Support

For deployment assistance or questions:
- Review this guide thoroughly
- Check logs for detailed error messages
- Consult platform-specific documentation
- Contact development team

---

**Last Updated**: May 2026  
**Version**: 1.0.0
