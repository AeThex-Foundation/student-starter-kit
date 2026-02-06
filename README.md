# Student Starter Kit

A beginner-friendly starter kit for students learning web development with JavaScript and Node.js.

## What's Inside

```
student-starter-kit/
├── public/            # Static web files (HTML, CSS)
│   ├── index.html     # Main web page
│   └── styles.css     # Stylesheet
├── src/               # JavaScript source code
│   ├── index.js       # Entry point
│   ├── greet.js       # Example module
│   └── math.js        # Math utility functions
├── tests/             # Test files
│   ├── greet.test.js  # Tests for greet module
│   └── math.test.js   # Tests for math module
├── .eslintrc.json     # Linting configuration
├── .prettierrc        # Code formatting configuration
└── package.json       # Project configuration
```

## Prerequisites

- [Node.js](https://nodejs.org/) version 18 or higher
- A code editor (we recommend [VS Code](https://code.visualstudio.com/))
- A terminal / command line

## Getting Started

1. **Clone the repository**

   ```bash
   git clone https://github.com/AeThex-Foundation/student-starter-kit.git
   cd student-starter-kit
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Run the project**

   ```bash
   npm start
   ```

4. **Open the web page**

   Open `public/index.html` in your browser to see the starter web page.

## Available Commands

| Command            | Description                          |
| ------------------ | ------------------------------------ |
| `npm start`        | Run the main application             |
| `npm run dev`      | Run with auto-reload on file changes |
| `npm test`         | Run the test suite                   |
| `npm run lint`     | Check code for common errors         |
| `npm run format`   | Auto-format your code                |

## Learning Path

Here's a suggested order for exploring this project:

1. **Start with `src/greet.js`** — Learn how functions and modules work
2. **Read `src/math.js`** — See how to write utility functions
3. **Look at `src/index.js`** — Understand how modules are imported and used
4. **Explore `tests/`** — Learn how to write tests for your code
5. **Open `public/index.html`** — See how HTML, CSS, and JavaScript connect

## Writing Your First Code

Try adding a new function to `src/math.js`:

```js
function cube(n) {
  return n * n * n;
}
```

Then write a test for it in `tests/math.test.js`:

```js
test('cube returns the cube of a number', () => {
  assert.strictEqual(cube(3), 27);
});
```

Run your tests with `npm test` to see if it passes.

## Troubleshooting

- **"node: command not found"** — Make sure Node.js is installed. Download it from [nodejs.org](https://nodejs.org/).
- **Tests failing** — Read the error message carefully. It tells you what was expected vs. what it got.
- **Lint errors** — Run `npm run format` to auto-fix most style issues.

## Resources

- [MDN Web Docs](https://developer.mozilla.org/) — Comprehensive web development reference
- [JavaScript.info](https://javascript.info/) — Modern JavaScript tutorial
- [Node.js Docs](https://nodejs.org/docs/latest/api/) — Official Node.js documentation

## License

[MIT](LICENSE)
