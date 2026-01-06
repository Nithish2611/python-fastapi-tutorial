# FastAPI Tutorial - Modern UI with VSCode Editor

A beautiful, modern FastAPI tutorial built with React featuring a stunning gradient UI, VSCode-themed interactive code editor, and 120 organized questions with serialized numbering.

## Features

### Modern Design
- **Purple Gradient Theme**: Beautiful gradient background and accents (#667eea → #764ba2)
- **Card-Based Layout**: Clean, modern card design with shadows and rounded corners
- **Inter Font Family**: Professional typography for better readability
- **Smooth Animations**: Hover effects and transitions throughout

### VSCode Code Editor
- **Dark Theme**: Authentic VSCode dark theme (#1e1e1e)
- **Live Code Editing**: Edit Python code in real-time
- **Syntax Highlighting**: Python syntax highlighting with Prism.js
- **Terminal Output**: Simulated terminal showing code execution results
- **Fira Code Font**: Monospace font with ligatures for code

### Interactive Learning
- **Copy to Clipboard**: One-click code copying
- **Try It Yourself**: Interactive button launches VSCode editor
- **Bilingual Content**: English explanations + Tamil-English (Tanglish) notes
- **Responsive Design**: Works perfectly on all devices

## Installation

1. Navigate to the project directory:
   ```bash
   cd fastapi-tutorial-python
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```
   Or use:
   ```bash
   npm start
   ```

4. Open your browser:
   ```
   http://localhost:3000
   ```

## Project Structure

```
fastapi-tutorial-python/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Header.js          # Gradient header navigation
│   │   ├── Sidebar.js         # Modern sidebar with categories
│   │   ├── Tutorial.js        # Main tutorial content
│   │   ├── CodeBlock.js       # Code display with Try It button
│   │   └── TryItEditor.js     # VSCode-style interactive editor
│   ├── data/
│   │   └── tutorials.js       # Tutorial content database
│   ├── styles/
│   │   └── App.css            # Modern UI + VSCode styles
│   ├── App.js
│   └── index.js
├── package.json
└── README.md
```

## How It Works

### 1. Browse Tutorials
- Select a topic from the sidebar
- Read theory with highlighted key points
- View syntax-highlighted code examples

### 2. Try Interactive Editor
- Click "▶ Try it Yourself" button
- VSCode-style editor opens in fullscreen overlay
- Edit the Python code
- Click "Run Code" to see output
- Terminal shows execution results

### 3. Learn Bilingually
- English explanations for clarity
- Tanglish notes for Tamil speakers
- Code examples with step-by-step breakdowns

## Adding New Tutorials

To add new tutorial content, edit `src/data/tutorials.js`:

```javascript
{
  id: 3,
  title: "Your Tutorial Title",
  category: "Category Name",
  content: {
    question: "Your question?",
    answer: "Your answer",
    code: `your code here`,
    runCommand: "command to run",
    steps: ["Step 1", "Step 2"],
    explanation: "Explanation in Tanglish"
  }
}
```

## Technologies Used

- **React 18**: Modern UI library
- **react-syntax-highlighter**: Code syntax highlighting
- **react-simple-code-editor**: Interactive code editing
- **Prism.js**: Python syntax parsing
- **CSS3**: Gradients, animations, grid & flexbox
- **Google Fonts**: Inter & Fira Code

## Color Scheme

- **Primary Gradient**: `#667eea` → `#764ba2` (Purple)
- **Background**: Gradient purple
- **Cards**: White with shadows
- **Text**: `#1a202c` (Dark gray)
- **Code Editor**: `#1e1e1e` (VSCode dark)
- **Terminal Text**: `#68d391` (Green)
- **Highlights**: Purple gradient accents

## License

MIT License
