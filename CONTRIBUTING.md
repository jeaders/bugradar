# Contributing to BugRadar

Thank you for your interest in contributing to BugRadar! This document provides guidelines and instructions for contributing.

## Code of Conduct

By participating in this project, you agree to abide by the [Contributor Covenant Code of Conduct](CODE_OF_CONDUCT.md).

## How to Contribute

### Reporting Bugs

Before creating bug reports, please check existing issues. When creating a bug report, include:

- **Clear title and description**
- **Steps to reproduce**
- **Expected vs actual behavior**
- **Screenshots** (if applicable)
- **Environment details** (OS, Node.js version, browser)

### Suggesting Features

Feature requests are welcome! Please:

- Check if the feature has already been requested
- Provide a clear use case
- Explain why it would be valuable to most users

### Pull Requests

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Setup

```bash
# Clone your fork
git clone https://github.com/yourusername/bugradar.git
cd bugradar

# Install dependencies
npm install

# Set up database
make db-up
make db-migrate

# Start development
npm run dev
```

### Code Style

- Use TypeScript for all new code
- Follow existing code patterns and conventions
- Run `npm run lint` and `npm run typecheck` before committing
- Write clear commit messages

### Testing

- Add tests for new features
- Ensure existing tests pass
- Test on multiple browsers if applicable

## Architecture Guidelines

### Adding a New Platform

1. Update `db/migrations/0001_initial_schema.sql` to include the new platform
2. Add platform configuration in the enricher service
3. Update the frontend platform list
4. Add platform-specific filters

### Adding a New API Endpoint

1. Create the route file in `apps/web/src/app/api/v1/`
2. Add TypeScript types in `apps/web/src/types/`
3. Update API documentation in `docs/api.md`
4. Add tests

### Frontend Components

- Use the existing design system (Tailwind classes)
- Ensure responsive design (mobile-first)
- Add proper TypeScript types
- Include loading and error states

## Questions?

Feel free to open an issue for any questions about contributing.

---

**BugRadar** - Built by Alex Mirici
