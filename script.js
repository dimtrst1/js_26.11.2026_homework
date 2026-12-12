class Student {
    constructor(name, surname, age, university, grades) {
        this.name = name;
        this.surname = surname;
        this.age = age;
        this.university = university;
        this.grades = grades;
    }
};

const students = [
    new Student("Дмитрий", "Иванов", 20, {
        name: "ОМУ",
        rector: "Иван Петров",
        faculties: ["IT", "Психология"]
    }, [90, 85, 100]),

    new Student("Александр", "Сидоров", 21, {
        name: "МГУ",
        rector: "Алексей Иванов",
        faculties: ["Менеджмент", "Экономика"]
    }, [80, 95, 90])
];

const container = document.querySelector("#students");
const info = document.querySelector("#info");

students.forEach(student => {
    const div = document.createElement("div");

    div.textContent = `${student.name} ${student.surname}, ${student.age} лет`;

    div.addEventListener("mouseenter", () => {
        info.innerHTML = `
            <p>Имя: ${student.name}</p>
            <p>Фамилия: ${student.surname}</p>
            <p>Возраст: ${student.age}</p>
            <p>Университет: ${student.university.name}</p>
            <p>Ректор: ${student.university.rector}</p>
            <p>Факультеты: ${student.university.faculties.join(", ")}</p>
            <p>Оценки: ${student.grades.join(", ")}</p>
        `;
    });

    container.append(div);
});

