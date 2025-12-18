# CHANGELOG

## [1.0.1] - 2025-10-19

### Fixed
- Fixed typo in user model: `users.lenght` → `users.length`
- Fixed password validation: Changed from float validation to string length validation
- Fixed session secret security: Moved to environment variables
- Fixed typo in job model: `comapanyname` → `companyname` (constructor parameter)

### Added
- Environment variable support with `.env.example`
- Comprehensive `.gitignore` file
- README.md with detailed documentation
- SETUP.md for quick installation
- Start and dev scripts in package.json
- dotenv package for environment variable management

### Security
- Removed hardcoded session secret
- Added environment variable configuration
- Secured file uploads directory in gitignore
- Added sensitive data protection guidelines

### Improved
- Better project documentation
- Enhanced security practices
- Improved development workflow
- Added validation improvements