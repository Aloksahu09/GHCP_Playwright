# Playwright Demo

A demonstration project for automated end-to-end testing using Playwright, showcasing testing scenarios for an e-commerce web application including login, product verification, cart management, and checkout processes.

## Key Features

- **Automated Login Testing**: Verifies user authentication with email and password.
- **Product Verification**: Ensures sample products (shirt, jacket, shoe) are displayed correctly on the products page.
- **Cart Management**: Tests adding products to the cart and verifying cart contents.
- **Checkout Process**: Simulates completing the checkout flow.
- **Reporting**: Integrates Allure for detailed test reports and HTML reports for easy visualization.

## Tech Stack / Technologies Used

- **Playwright**: For end-to-end testing across multiple browsers.
- **TypeScript**: For writing test scripts with type safety.
- **Node.js**: Runtime environment for running tests.
- **Allure Playwright**: For generating comprehensive test reports.

## Prerequisites

- Node.js (version 14 or higher)
- npm (comes with Node.js)

## Installation Steps

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd playwright-demo
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Install Playwright browsers:
   ```bash
   npx playwright install
   ```

## Environment Variables

No environment variables are required for this project.

## How to Run/Usage

To run all tests:
```bash
npx playwright test
```

To run tests in a specific browser (e.g., Chromium):
```bash
npx playwright test --project=chromium
```

To run a specific test file:
```bash
npx playwright test tests/login-and-verify.spec.ts
```

To view the HTML test report after running tests:
```bash
npx playwright show-report
```

To generate and view Allure reports:
```bash
npx allure generate allure-results --clean
npx allure open
```

## Testing

Run the test suite using:
```bash
npx playwright test
```

For headless mode:
```bash
npx playwright test --headed
```

To run tests with debugging:
```bash
npx playwright test --debug
```

## Contributing Guidelines

1. Fork the repository.
2. Create a new branch for your feature or bug fix.
3. Write tests for any new functionality.
4. Ensure all tests pass.
5. Submit a pull request with a clear description of your changes.

## License

This project is licensed under the ISC License.

## Author/Contact

[Your Name] / [GitHub Profile URL] / [Email]