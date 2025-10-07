# Contributing to News Verifier

First off, thank you for considering contributing to News Verifier! It's people like you that make this platform a great tool for fighting misinformation.

## 🌟 How Can I Contribute?

### Reporting Bugs

Before creating bug reports, please check the existing issues as you might find out that you don't need to create one. When you are creating a bug report, please include as many details as possible:

**Bug Report Template:**
```markdown
**Describe the bug**
A clear and concise description of what the bug is.

**To Reproduce**
Steps to reproduce the behavior:
1. Go to '...'
2. Click on '....'
3. Scroll down to '....'
4. See error

**Expected behavior**
A clear and concise description of what you expected to happen.

**Screenshots**
If applicable, add screenshots to help explain your problem.

**Environment:**
 - OS: [e.g. iOS, Windows, Mac]
 - Browser: [e.g. chrome, safari]
 - Version: [e.g. 22]

**Additional context**
Add any other context about the problem here.
```

### Suggesting Enhancements

Enhancement suggestions are tracked as GitHub issues. When creating an enhancement suggestion, please include:

- **Use a clear and descriptive title**
- **Provide a step-by-step description** of the suggested enhancement
- **Provide specific examples** to demonstrate the steps
- **Describe the current behavior** and explain the behavior you expected
- **Explain why this enhancement would be useful**

### Pull Requests

1. Fork the repo and create your branch from `main`
2. If you've added code that should be tested, add tests
3. Ensure the test suite passes
4. Make sure your code lints
5. Issue that pull request!

## 🏗️ Development Process

### Setting Up Development Environment

1. **Fork and Clone**
   ```bash
   git clone https://github.com/yourusername/news-verifier.git
   cd news-verifier
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Set Up Environment**
   ```bash
   cp .env.example .env.local
   # Add your NewsAPI key
   ```

4. **Start Development Server**
   ```bash
   npm run dev
   ```

### Project Structure Guidelines

```
/app          → Next.js pages and API routes
/components   → Reusable React components
/lib          → Utility functions and algorithms
/store        → State management (Zustand)
/types        → TypeScript type definitions
/hooks        → Custom React hooks
```

### Coding Standards

#### TypeScript
- Use TypeScript for all new files
- Define proper types, avoid `any`
- Use interfaces for object shapes
- Export types from `/types/index.ts`

#### React Components
- Use functional components with hooks
- Keep components small and focused
- Extract reusable logic into custom hooks
- Use proper prop typing

#### Styling
- Use Tailwind CSS classes
- Follow the design system in `/lib/constants.ts`
- Keep inline styles minimal
- Use Shadcn/ui components when possible

#### Naming Conventions
- Components: PascalCase (e.g., `ArticleCard.tsx`)
- Functions: camelCase (e.g., `calculateScore`)
- Constants: UPPER_SNAKE_CASE (e.g., `API_BASE_URL`)
- Types/Interfaces: PascalCase (e.g., `Article`, `CredibilityScore`)

### Code Style

```typescript
// Good
interface Article {
  title: string;
  content: string;
}

function analyzeArticle(article: Article): CredibilityScore {
  // Implementation
  return score;
}

// Bad
interface article {
  Title: string;
  Content: string;
}

function AnalyzeArticle(article: any) {
  // Implementation
  return score;
}
```

### Git Commit Messages

Format: `type(scope): subject`

**Types:**
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting, etc.)
- `refactor`: Code refactoring
- `test`: Adding tests
- `chore`: Maintenance tasks

**Examples:**
```
feat(search): add date range filter
fix(scoring): correct bias calculation formula
docs(readme): update setup instructions
style(components): format with prettier
refactor(api): simplify news fetching logic
test(scoring): add unit tests for credibility algorithm
chore(deps): update dependencies
```

## 📝 Areas for Contribution

### High Priority
- [ ] Add more news sources to database
- [ ] Improve credibility scoring algorithm
- [ ] Add unit tests for core functions
- [ ] Enhance mobile responsiveness
- [ ] Improve accessibility (WCAG 2.1)

### Features Needed
- [ ] User authentication system
- [ ] Article bookmarking
- [ ] Browser extension
- [ ] Dark mode
- [ ] Multi-language support
- [ ] Export analysis as PDF
- [ ] Social sharing features
- [ ] Email notifications

### Algorithm Improvements
- [ ] Better headline sensationalism detection
- [ ] Image verification integration
- [ ] Quote verification system
- [ ] Natural language processing enhancements
- [ ] Machine learning model integration

### Documentation
- [ ] API documentation
- [ ] Component documentation
- [ ] Video tutorials
- [ ] User guides
- [ ] Translation to other languages

## 🧪 Testing

### Running Tests
```bash
# Run all tests
npm test

# Run tests in watch mode
npm test -- --watch

# Run tests with coverage
npm test -- --coverage
```

### Writing Tests
- Write tests for new features
- Maintain test coverage above 80%
- Test edge cases
- Mock external API calls

**Example:**
```typescript
import { calculateCredibilityScore } from '@/lib/credibility-scoring';

describe('Credibility Scoring', () => {
  it('should return high score for reputable source', () => {
    const article = {
      source: { name: 'Reuters' },
      // ... other properties
    };
    
    const score = calculateCredibilityScore(article);
    expect(score.overall).toBeGreaterThan(80);
  });
});
```

## 🎨 Design Contributions

### UI/UX Improvements
- Follow existing design system
- Maintain consistency across pages
- Consider accessibility
- Test on multiple devices
- Provide mockups for major changes

### Design Tools
- Figma files: [Link to designs]
- Color palette: See `/lib/constants.ts`
- Component library: Shadcn/ui
- Icons: Lucide React

## 📚 Documentation Contributions

### What to Document
- New features
- API changes
- Configuration options
- Common issues and solutions
- Use cases and examples

### Documentation Style
- Clear and concise
- Use examples
- Include code snippets
- Add screenshots when helpful
- Keep formatting consistent

## 🔍 Source Database Contributions

### Adding News Sources

1. Research the source thoroughly
2. Gather credibility metrics
3. Add to `/lib/source-reliability.ts`

**Template:**
```typescript
{
  id: 'source-id',
  name: 'Source Name',
  domain: 'source.com',
  credibility_score: 85, // 0-100
  political_leaning: 'center', // left, center-left, center, center-right, right
  ownership: 'Owner Company',
  historical_accuracy: 88,
  bias_rating: 25,
  fact_check_record: {
    total: 500,
    passed: 440,
    failed: 60,
  },
  tier: 'premium', // premium, standard, questionable
}
```

### Source Verification Criteria
- Established publication history (3+ years)
- Clear editorial standards
- Transparent ownership
- Professional journalism practices
- Track record of accuracy

## ⚖️ Code of Conduct

### Our Pledge
We pledge to make participation in our project a harassment-free experience for everyone, regardless of age, body size, disability, ethnicity, gender identity, experience level, nationality, personal appearance, race, religion, or sexual identity.

### Our Standards
**Positive behavior includes:**
- Using welcoming and inclusive language
- Being respectful of differing viewpoints
- Gracefully accepting constructive criticism
- Focusing on what is best for the community
- Showing empathy towards other community members

**Unacceptable behavior includes:**
- Harassment, trolling, or derogatory comments
- Public or private harassment
- Publishing others' private information
- Other conduct which could reasonably be considered inappropriate

### Enforcement
Instances of abusive, harassing, or otherwise unacceptable behavior may be reported to the project team. All complaints will be reviewed and investigated and will result in a response that is deemed necessary and appropriate to the circumstances.

## 🙏 Recognition

Contributors will be recognized in the following ways:
- Added to CONTRIBUTORS.md
- Mentioned in release notes
- Featured in monthly contributor spotlight
- Special badges for significant contributions

## 📞 Questions?

- Create an issue with the `question` label
- Join our community Discord: [Link]
- Email: contributors@newsverifier.com

## 📄 License

By contributing, you agree that your contributions will be licensed under the MIT License.

---

Thank you for contributing to make news verification accessible to everyone! 🌍✨


