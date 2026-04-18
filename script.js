const STORAGE_KEYS = {
  task: "study-tracker-task",
  dayOpen: "study-tracker-day-open"
};

const planData = [
  {
    day: "May 4",
    tasks: [
      "Java: Computer Basics",
      "DSA: Arrays Intro",
      "JS: Variables",
      "Gen AI: Intro"
    ]
  },
  {
    day: "May 5",
    tasks: [
      "Java: Control Statements",
      "DSA: Arrays Problems",
      "JS: Operators",
      "Gen AI: Pipeline"
    ]
  },
  {
    day: "May 6",
    tasks: [
      "Java: OOP Basics",
      "DSA: Hashing",
      "JS: Functions",
      "Gen AI: Preprocessing"
    ]
  },
  {
    day: "May 7",
    tasks: [
      "Java: Inheritance",
      "DSA: Hashing Problems",
      "JS: Arrays",
      "Gen AI: Vectorization"
    ]
  },
  {
    day: "May 8",
    tasks: [
      "Java: Polymorphism",
      "DSA: Sorting",
      "JS: Objects",
      "Gen AI: LLM"
    ]
  },
  {
    day: "May 9",
    tasks: [
      "Java: Strings",
      "DSA: Sorting Problems",
      "JS: map/filter",
      "Gen AI: Transformers"
    ]
  },
  {
    day: "May 10",
    tasks: [
      "Java: Exception Handling",
      "DSA: Linked List",
      "JS: DOM",
      "Gen AI: ChatGPT"
    ]
  },
  {
    day: "May 11",
    tasks: [
      "Java: Packages",
      "DSA: LL Problems",
      "JS: Events",
      "Gen AI: Revision"
    ]
  },
  {
    day: "May 12",
    tasks: [
      "Java: Collections List",
      "DSA: Sliding Window",
      "JS: ES6",
      "Gen AI: Prompt Eng"
    ]
  },
  {
    day: "May 13",
    tasks: [
      "Java: Set & Map",
      "DSA: Sliding Problems",
      "JS: Spread",
      "Gen AI: Embeddings"
    ]
  },
  {
    day: "May 14",
    tasks: [
      "Java: HashMap",
      "DSA: Two Pointers",
      "JS: Callbacks",
      "Gen AI: Vector DB"
    ]
  },
  {
    day: "May 15",
    tasks: [
      "Java: Multithreading",
      "DSA: Two Pointer Problems",
      "JS: Promises",
      "Gen AI: RAG"
    ]
  },
  {
    day: "May 16",
    tasks: [
      "Java: Advanced Threads",
      "DSA: Bit Manipulation",
      "JS: async/await",
      "Gen AI: Apps"
    ]
  },
  {
    day: "May 17",
    tasks: [
      "Java: Lambda",
      "DSA: Bit Problems",
      "JS: fetch",
      "Gen AI: Limitations"
    ]
  },
  {
    day: "May 18",
    tasks: [
      "Java: Streams",
      "DSA: Mixed",
      "JS: Closures",
      "Gen AI: Revision"
    ]
  },
  {
    day: "May 19",
    tasks: [
      "Java: I/O",
      "DSA: Arrays Revision",
      "JS: Hoisting",
      "Gen AI: Full Revision"
    ]
  },
  {
    day: "May 20",
    tasks: [
      "Java: NIO",
      "DSA: LL Revision",
      "JS: Event Loop",
      "Gen AI: Practice"
    ]
  },
  {
    day: "May 21",
    tasks: [
      "Java: Garbage Collection",
      "DSA: Sliding + 2P",
      "JS: Revision",
      "Gen AI: Weak Topics"
    ]
  },
  {
    day: "May 22",
    tasks: [
      "Java: Maven",
      "DSA: Mixed",
      "JS: Full Revision",
      "Gen AI: Final Revision"
    ]
  },
  {
    day: "May 23",
    tasks: [
      "Java: Full Revision",
      "DSA: Full Revision",
      "JS: Quick Revision",
      "Gen AI: Quick Revision"
    ]
  }
];

const planContainer = document.getElementById("plan");
const progressText = document.getElementById("progress");
const progressFill = document.getElementById("progress-fill");
const completedCount = document.getElementById("completed-count");
const remainingCount = document.getElementById("remaining-count");
const completedDays = document.getElementById("completed-days");
const statusMessage = document.getElementById("status-message");
const expandAllButton = document.getElementById("expand-all");
const resetButton = document.getElementById("reset-progress");
const progressRing = document.querySelector(".progress-ring");

function taskStorageKey(id) {
  return `${STORAGE_KEYS.task}-${id}`;
}

function dayStorageKey(index) {
  return `${STORAGE_KEYS.dayOpen}-${index}`;
}

function isDayOpen(index) {
  const savedValue = localStorage.getItem(dayStorageKey(index));

  if (savedValue === null) {
    return index === 0;
  }

  return savedValue === "true";
}

function setDayOpenState(index, isOpen, dayElement, tasksElement, togglePill) {
  tasksElement.hidden = !isOpen;
  togglePill.textContent = isOpen ? "Hide tasks" : "Show tasks";
  dayElement.dataset.open = String(isOpen);
  localStorage.setItem(dayStorageKey(index), isOpen);
}

function updateTaskVisualState(label, checked) {
  label.classList.toggle("is-checked", checked);
}

function buildTracker() {
  planData.forEach((dayObj, dayIndex) => {
    const dayDiv = document.createElement("article");
    dayDiv.className = "day";

    const header = document.createElement("div");
    header.className = "day-header";

    const titleWrap = document.createElement("div");
    titleWrap.className = "day-title-wrap";

    const title = document.createElement("h3");
    title.textContent = dayObj.day;

    const dayMeta = document.createElement("p");
    dayMeta.className = "day-meta";
    dayMeta.textContent = `${dayObj.tasks.length} focused tasks`;

    titleWrap.append(title, dayMeta);

    const togglePill = document.createElement("button");
    togglePill.className = "toggle-pill";
    togglePill.type = "button";

    const tasksDiv = document.createElement("div");
    tasksDiv.className = "tasks";

    const toggleDay = () => {
      const nextState = tasksDiv.hidden;
      setDayOpenState(dayIndex, nextState, dayDiv, tasksDiv, togglePill);
    };

    header.addEventListener("click", toggleDay);
    togglePill.addEventListener("click", event => {
      event.stopPropagation();
      toggleDay();
    });

    dayObj.tasks.forEach((task, taskIndex) => {
      const taskId = `${dayIndex}-${taskIndex}`;
      const label = document.createElement("label");
      label.className = "task-item";

      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.id = taskId;
      checkbox.checked = localStorage.getItem(taskStorageKey(taskId)) === "true";

      const taskText = document.createElement("span");
      taskText.className = "task-text";
      taskText.textContent = task;

      checkbox.addEventListener("change", () => {
        localStorage.setItem(taskStorageKey(taskId), checkbox.checked);
        updateTaskVisualState(label, checkbox.checked);
        updateProgress();
      });

      updateTaskVisualState(label, checkbox.checked);
      label.append(checkbox, taskText);
      tasksDiv.appendChild(label);
    });

    header.append(titleWrap, togglePill);
    dayDiv.append(header, tasksDiv);
    planContainer.appendChild(dayDiv);

    setDayOpenState(dayIndex, isDayOpen(dayIndex), dayDiv, tasksDiv, togglePill);
  });
}

function updateProgress() {
  const dayElements = document.querySelectorAll(".day");
  const checkboxes = document.querySelectorAll(".task-item input");
  const totalTasks = checkboxes.length;
  const checkedTasks = [...checkboxes].filter(checkbox => checkbox.checked).length;
  const percent = totalTasks ? Math.round((checkedTasks / totalTasks) * 100) : 0;

  let finishedDayCount = 0;

  dayElements.forEach(dayElement => {
    const dayCheckboxes = dayElement.querySelectorAll(".task-item input");
    const dayCompletedCount = [...dayCheckboxes].filter(checkbox => checkbox.checked).length;
    const dayDone = dayCheckboxes.length > 0 && dayCompletedCount === dayCheckboxes.length;
    const dayMeta = dayElement.querySelector(".day-meta");

    if (dayDone) {
      finishedDayCount += 1;
    }

    dayElement.classList.toggle("is-complete", dayDone);
    dayMeta.textContent = `${dayCompletedCount}/${dayCheckboxes.length} tasks complete`;
  });

  progressText.textContent = `${percent}%`;
  progressFill.style.width = `${percent}%`;
  completedCount.textContent = checkedTasks;
  remainingCount.textContent = totalTasks - checkedTasks;
  completedDays.textContent = finishedDayCount;

  progressRing.style.background = `conic-gradient(var(--primary) ${percent * 3.6}deg, rgba(195, 100, 54, 0.12) ${percent * 3.6}deg 360deg)`;

  if (percent === 100 && totalTasks > 0) {
    statusMessage.textContent = "Amazing work. You completed the full study plan.";
  } else if (checkedTasks > 0) {
    statusMessage.textContent = "Your progress is saved in this browser automatically.";
  } else {
    statusMessage.textContent = "Start with one task today and the tracker will save everything for you.";
  }

  const allExpanded = [...document.querySelectorAll(".tasks")].every(tasks => !tasks.hidden);
  expandAllButton.textContent = allExpanded ? "Collapse all" : "Expand all";
}

function toggleAllDays() {
  const tasksSections = [...document.querySelectorAll(".tasks")];
  const shouldExpand = tasksSections.some(tasks => tasks.hidden);

  tasksSections.forEach((tasksElement, index) => {
    const dayElement = tasksElement.closest(".day");
    const togglePill = dayElement.querySelector(".toggle-pill");
    setDayOpenState(index, shouldExpand, dayElement, tasksElement, togglePill);
  });

  updateProgress();
}

function resetProgress() {
  const confirmed = window.confirm(
    "Reset all saved progress for this tracker?"
  );

  if (!confirmed) {
    return;
  }

  document.querySelectorAll(".task-item input").forEach(checkbox => {
    checkbox.checked = false;
    localStorage.removeItem(taskStorageKey(checkbox.id));
    updateTaskVisualState(checkbox.closest(".task-item"), false);
  });

  document.querySelectorAll(".tasks").forEach((tasksElement, index) => {
    const dayElement = tasksElement.closest(".day");
    const togglePill = dayElement.querySelector(".toggle-pill");
    const openByDefault = index === 0;
    localStorage.removeItem(dayStorageKey(index));
    setDayOpenState(index, openByDefault, dayElement, tasksElement, togglePill);
  });

  updateProgress();
}

buildTracker();
updateProgress();

expandAllButton.addEventListener("click", toggleAllDays);
resetButton.addEventListener("click", resetProgress);
