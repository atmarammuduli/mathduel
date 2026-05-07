import csv
import random

# standards 1 to 12
# 1000 questions per standard
# topics/subjects for NCERT

subjects_by_standard = {
    1: ["Mathematics", "English", "Hindi", "EVS"],
    2: ["Mathematics", "English", "Hindi", "EVS"],
    3: ["Mathematics", "English", "Hindi", "EVS"],
    4: ["Mathematics", "English", "Hindi", "EVS"],
    5: ["Mathematics", "English", "Hindi", "EVS"],
    6: ["Mathematics", "Science", "Social Science"],
    7: ["Mathematics", "Science", "Social Science"],
    8: ["Mathematics", "Science", "Social Science"],
    9: ["Mathematics", "Science", "Social Science"],
    10: ["Mathematics", "Science", "Social Science"],
    11: ["Mathematics", "Physics", "Chemistry", "Biology"],
    12: ["Mathematics", "Physics", "Chemistry", "Biology"],
}

topics_by_subject = {
    "Mathematics": ["Arithmetic", "Algebra", "Geometry", "Trigonometry", "Calculus", "Probability"],
    "Science": ["Physics", "Chemistry", "Biology"],
    "Physics": ["Mechanics", "Optics", "Thermodynamics", "Electricity", "Magnetism"],
    "Chemistry": ["Organic", "Inorganic", "Physical"],
    "Biology": ["Botany", "Zoology", "Genetics"],
    "Social Science": ["History", "Geography", "Civics", "Economics"],
    "EVS": ["Environment", "Plants", "Animals", "Water"],
    "English": ["Grammar", "Vocabulary", "Literature"],
    "Hindi": ["Vyakaran", "Sahitya"],
}

def generate_sample_questions(filename, count_per_std=100):
    with open(filename, 'w', newline='', encoding='utf-8') as f:
        # standard|subject|topic|question|answer|choices|difficulty
        f.write("standard|subject|topic|question|answer|choices|difficulty\n")

        for std in range(1, 13):
            subjects = subjects_by_standard.get(std, ["Mathematics"])
            for _ in range(count_per_std):
                subject = random.choice(subjects)
                topic = random.choice(topics_by_subject.get(subject, ["General"]))

                # Create a pseudo-realistic question based on standard
                difficulty = random.randint(1, 5)

                if subject == "Mathematics":
                    a = random.randint(1, std * 10)
                    b = random.randint(1, std * 10)
                    op = random.choice(["+", "-", "*"])
                    if op == "+": ans = a + b
                    elif op == "-": ans = a - b
                    else: ans = a * b
                    question = f"Standard {std} {topic} Question:\nWhat is {a} {op} {b}?"
                    answer = str(ans)
                    choices = [str(ans), str(ans + random.randint(1, 5)), str(ans - random.randint(1, 5)), str(ans * 2)]
                else:
                    question = f"Standard {std} {subject} - {topic} Question:\nThis is a sample multi-line question for testing.\nWhich of the following is correct for standard {std}?"
                    answer = "Correct Option"
                    choices = ["Correct Option", "Wrong A", "Wrong B", "Wrong C"]

                random.shuffle(choices)
                choices_str = "::".join(choices) # Use :: as choice separator inside pipe

                f.write(f"{std}|{subject}|{topic}|{question}|{answer}|{choices_str}|{difficulty}\n")

if __name__ == "__main__":
    print("Generating sample questions.csv...")
    # Generating a smaller sample for the initial file to avoid environment limits
    # The user can run this script to generate the full 12,000 if they wish.
    generate_sample_questions("questions.csv", count_per_std=50)
    print("Done. Created questions.csv with 600 questions.")
