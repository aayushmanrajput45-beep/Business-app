# Security

## Security Architecture

### Authentication
- Supabase Auth with email/password
- Server-side session validation on every request
- Protected routes via middleware
- Password reset flow with time-limited tokens

### Multi-Tenant Isolation
- **Row Level Security (RLS):** Every database table has RLS policies ensuring tenants can only access their own data
- **Helper functions:** `is_business_member()` and `get_business_role()` validate access server-side
- **No client-side bypass:** All data operations are validated server-side even if client checks are circumvented

### Data Protection
- All data transmitted over HTTPS
- Sensitive values never exposed to client-side logs
- File uploads validated for type and size
- File storage paths are tenant-scoped and not publicly accessible

### Role-Based Access Control
- 7 roles: Owner, Admin, Manager, Sales, Accountant, Employee, Viewer
- Permissions enforced at database level via RLS
- Additional permission checks in application layer

### Input Validation
- All form inputs validated with Zod schemas
- Server-side validation on all API routes
- SQL injection prevention via Supabase parameterized queries
- XSS prevention via React's built-in escaping

## Security Assumptions

1. Supabase is correctly configured with RLS enabled on all tables
2. Service role key is never exposed to client-side code
3. Environment variables are properly secured
4. HTTPS is enforced in production

## Future Security Improvements

- [ ] Rate limiting implementation
- [ ] Two-factor authentication
- [ ] Audit log review automation
- [ ] Security penetration testing
- [ ] OWASP Top 10 compliance review
- [ ] GDPR/DPDP Act compliance review
- [ ] Automated dependency vulnerability scanning
- [ ] Content Security Policy headers
- [ ] Web Application Firewall integration

## Reporting Vulnerabilities

If you discover a security vulnerability, please email security@businessos.app. Do not create public GitHub issues for security vulnerabilities.
