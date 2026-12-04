const days = document.querySelectorAll('#days li');
const dayTitle = document.getElementById('day-title');
const classesList = document.getElementById('classes');
const homeworkList = document.getElementById('homework-list');

const newClassInput = document.getElementById('new-class');
const addClassBtn = document.getElementById('add-class-button');

const subjectSelect = document.getElementById('subject-select');
const newHomeworkInput = document.getElementById('new-homework');
const addHomeworkBtn = document.getElementById('add-homework');

let currentDay = 'Thursday';

let scheduleData = JSON.parse(localStorage.getItem('autumnScheduleData')) || {
    Monday: { classes: [], homework: {} },
    Tuesday: { classes: [], homework: {} },
    Wednesday: { classes: [], homework: {} },
    Thursday: { classes: [], homework: {} },
    Friday: { classes: [], homework: {} }
};

function saveSchedule() {
    localStorage.setItem('autumnScheduleData', JSON.stringify(scheduleData));
}

function renderDay() {
    dayTitle.textContent = currentDay;

    
    classesList.innerHTML = '';
    subjectSelect.innerHTML = '<option value="" disabled selected>Choose a subject</option>';

    const dayClasses = scheduleData[currentDay].classes;
    dayClasses.forEach((subject, idx) => {
        const li = document.createElement('li');
        li.textContent = `${idx + 1}. ${subject}`;
        classesList.appendChild(li);

        const option = document.createElement('option');
        option.value = subject;
        option.textContent = subject;
        subjectSelect.appendChild(option);
    });

    
    homeworkList.innerHTML = '';
    const dayHomework = scheduleData[currentDay].homework;

    Object.keys(dayHomework).forEach((subject) => {
        const hw = dayHomework[subject];
        const li = document.createElement('li');

        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.checked = Boolean(hw.completed);

        const span = document.createElement('span');
        span.textContent = `${subject}: ${hw.description}`;
        if (hw.completed) {
            span.style.textDecoration = 'line-through';
            span.style.opacity = '0.65';
        }

        checkbox.addEventListener('change', () => {
            scheduleData[currentDay].homework[subject].completed = checkbox.checked;
            saveSchedule();
            renderDay();
        });

        li.appendChild(checkbox);
        li.appendChild(span);
        homeworkList.appendChild(li);
    });
}


days.forEach((dayEl) => {
    dayEl.addEventListener('click', () => {
        days.forEach((item) => item.classList.remove('active'));
        dayEl.classList.add('active');
        currentDay = dayEl.textContent.trim();
        renderDay();
    });
});


addClassBtn.addEventListener('click', () => {
    const subjectName = newClassInput.value.trim();
    if (!subjectName) return;

    if (!scheduleData[currentDay].classes.includes(subjectName)) {
        scheduleData[currentDay].classes.push(subjectName);
        saveSchedule();
        renderDay();
    }
    newClassInput.value = '';
});


addHomeworkBtn.addEventListener('click', () => {
    const selectedSubject = subjectSelect.value;
    const description = newHomeworkInput.value.trim();
    if (!selectedSubject || !description) return;

    scheduleData[currentDay].homework[selectedSubject] = {
        description,
        completed: false
    };

    saveSchedule();
    renderDay();
    newHomeworkInput.value = '';
});


renderDay();
