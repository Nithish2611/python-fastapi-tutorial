import re
import json

def parse_fastapi_questions(file_path):
    """Parse the FastAPI questions file and convert to JavaScript format"""

    with open(file_path, 'r', encoding='utf-8') as f:
        content = f.read()

    # Split by question numbers
    questions = re.split(r'\nQ(\d+):', content)

    tutorials = []

    # Category mapping based on question numbers
    def get_category(q_num):
        q_num = int(q_num)
        if q_num <= 2:
            return "Getting Started"
        elif q_num == 3 or q_num == 12:
            return "Pydantic & Validation"
        elif q_num == 4:
            return "Request Handling"
        elif q_num == 5:
            return "Database Basics"
        elif q_num in [6] or (76 <= q_num <= 85):
            return "Authentication & Security"
        elif q_num in [7, 23]:
            return "Background Tasks"
        elif q_num == 8:
            return "Middleware & Dependencies"
        elif q_num in [9, 17, 30, 92]:
            return "File Operations"
        elif q_num == 10 or (86 <= q_num <= 95):
            return "Testing"
        elif q_num == 11:
            return "CORS & Configuration"
        elif q_num in [13, 25, 26, 27, 28, 29, 120]:
            return "API Design"
        elif q_num in [14, 24, 114]:
            return "WebSockets & Real-time"
        elif q_num in [15, 81]:
            return "Rate Limiting"
        elif q_num in [16, 18, 19]:
            return "Advanced Features"
        elif q_num == 20 or q_num == 22 or (61 <= q_num <= 75):
            return "Database Advanced"
        elif q_num == 31 or (35 <= q_num <= 45):
            return "Performance & Optimization"
        elif 46 <= q_num <= 60:
            return "Async Programming"
        elif 96 <= q_num <= 105:
            return "Deployment"
        elif 106 <= q_num <= 119:
            return "Real-world Projects"
        else:
            return "Miscellaneous"

    for i in range(1, len(questions), 2):
        if i + 1 < len(questions):
            q_num = questions[i].strip()
            q_content = questions[i + 1]

            # Extract question title
            title_match = re.search(r'^([^\n]+)', q_content)
            title = title_match.group(1).strip() if title_match else ""

            # Extract English answer
            answer_match = re.search(r'Answer \(English\):\s*(.*?)(?=Explanation \(Tanglish\):|$)', q_content, re.DOTALL)
            answer = answer_match.group(1).strip() if answer_match else ""

            # Extract Tanglish explanation
            explanation_match = re.search(r'Explanation \(Tanglish\):\s*(.*?)(?=\nQ\d+:|$)', q_content, re.DOTALL)
            explanation = explanation_match.group(1).strip() if explanation_match else ""

            # Extract code if present (look for python code blocks)
            code_match = re.findall(r'```python\s*(.*?)```', answer, re.DOTALL)
            code = code_match[0].strip() if code_match else ""

            # If no code block found, check for inline python code
            if not code:
                code_match = re.search(r'python(.*?)(?=Run with:|Explanation|$)', answer, re.DOTALL)
                if code_match:
                    code = code_match.group(1).strip()

            # Extract run command if present
            run_match = re.search(r'Run with:\s*`?([^`\n]+)', answer)
            run_command = run_match.group(1).strip() if run_match else ""

            tutorial = {
                "id": int(q_num),
                "title": title,
                "category": get_category(q_num),
                "content": {
                    "question": title,
                    "answer": answer.replace('```python', '').replace('```', '').strip(),
                    "code": code,
                    "runCommand": run_command,
                    "explanation": explanation
                }
            }

            tutorials.append(tutorial)

    return sorted(tutorials, key=lambda x: x['id'])

def generate_javascript_file(tutorials, output_path):
    """Generate JavaScript file from tutorials"""

    js_content = "export const tutorials = [\n"

    for tutorial in tutorials:
        js_content += "  {\n"
        js_content += f"    id: {tutorial['id']},\n"
        js_content += f"    title: {json.dumps(tutorial['title'])},\n"
        js_content += f"    category: {json.dumps(tutorial['category'])},\n"
        js_content += "    content: {\n"
        js_content += f"      question: {json.dumps(tutorial['content']['question'])},\n"

        if tutorial['content']['answer']:
            js_content += f"      answer: {json.dumps(tutorial['content']['answer'])},\n"

        if tutorial['content']['code']:
            js_content += f"      code: {json.dumps(tutorial['content']['code'])},\n"

        if tutorial['content']['runCommand']:
            js_content += f"      runCommand: {json.dumps(tutorial['content']['runCommand'])},\n"

        if tutorial['content']['explanation']:
            js_content += f"      explanation: {json.dumps(tutorial['content']['explanation'])}\n"

        js_content += "    }\n"
        js_content += "  },\n"

    js_content += "];\n"

    with open(output_path, 'w', encoding='utf-8') as f:
        f.write(js_content)

if __name__ == "__main__":
    input_file = r"c:\xampp\htdocs\Projects\tutorials\python-fastapi-tutorial\example.txt"
    output_file = r"c:\xampp\htdocs\Projects\tutorials\python-fastapi-tutorial\fastapi-tutorial-python\src\data\tutorials.js"

    print("Parsing FastAPI questions...")
    tutorials = parse_fastapi_questions(input_file)

    print(f"Found {len(tutorials)} questions")
    print(f"Generating JavaScript file at {output_file}...")

    generate_javascript_file(tutorials, output_file)

    print("✅ Done! tutorials.js has been generated successfully!")
    print(f"Total tutorials: {len(tutorials)}")

    # Print category summary
    categories = {}
    for t in tutorials:
        cat = t['category']
        categories[cat] = categories.get(cat, 0) + 1

    print("\nCategory Summary:")
    for cat, count in sorted(categories.items()):
        print(f"  {cat}: {count} questions")
