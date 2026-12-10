// ==========================================
// 1. DJANGO COURSE MODULES AND TOPICS
// ==========================================

let modules = [

    {
        title: "Module 1 – Installation & Project Setup",
        topics: [
            "Python and Django installation",
            "Virtual environment",
            "Django project creation",
            "Project folder structure",
            "Development server"
        ]
    },

    {
        title: "Module 2 – Views and URL Dispatching",
        topics: [
            "Views and view functions",
            "HttpResponse",
            "URL patterns and path()",
            "URL names and reverse URL lookup",
            "Request and response cycle"
        ]
    },

    {
        title: "Module 3 – Django Applications",
        topics: [
            "What is a Django application?",
            "Create an app using startapp",
            "Project vs application",
            "Register app in settings.py",
            "App-level urls.py",
            "Connect app URLs with project URLs"
        ]
    },

    {
        title: "Module 4 – Templates and Rendering",
        topics: [
            "What are templates?",
            "Template folder structure",
            "render() function",
            "Context and dictionary",
            "Django Template Language (DTL)",
            "Variables and filters",
            "if and for statements in templates",
            "Template inheritance"
        ]
    },

    {
        title: "Module 5 – Static Files and HTML/CSS",
        topics: [
            "Static files",
            "CSS integration",
            "JavaScript integration",
            "Images in Django",
            "Bootstrap integration"
        ]
    },

    {
        title: "Module 6 – Models and Database",
        topics: [
            "What are models?",
            "Create models",
            "Database configuration",
            "makemigrations",
            "migrate",
            "CRUD operations",
            "Django ORM",
            "QuerySets"
        ]
    },

    {
        title: "Module 7 – Django Admin",
        topics: [
            "Admin panel",
            "Create superuser",
            "Register models",
            "Customize admin panel"
        ]
    },

    {
        title: "Module 8 – Forms and Validation",
        topics: [
            "HTML forms",
            "Django forms",
            "ModelForm",
            "Form validation",
            "GET and POST methods"
        ]
    },

    {
        title: "Module 9 – Advanced Django",
        topics: [
            "Authentication and authorization",
            "Login and logout",
            "Sessions and cookies",
            "Messages framework",
            "File uploads",
            "Class-based views",
            "Middleware",
            "Pagination",
            "Django REST Framework and APIs"
        ]
    },

    {
        title: "Module 10 – Deployment",
        topics: [
            "Environment variables",
            "Production settings",
            "Static file collection",
            "Database deployment",
            "Deploy Django project"
        ]
    }

];


// ==========================================
// 2. SAVE AND LOAD MODULES
// ==========================================

const MODULES_STORAGE_KEY = "djangoCourseModules";

const savedModules = localStorage.getItem(MODULES_STORAGE_KEY);

if (savedModules !== null) {

    try {

        modules = JSON.parse(savedModules);

    } catch (error) {

        console.error("Unable to load saved modules:", error);

    }

} else {

    localStorage.setItem(
        MODULES_STORAGE_KEY,
        JSON.stringify(modules)
    );

}


// ==========================================
// 3. LOCAL STORAGE FOR PROGRESS
// ==========================================

const STORAGE_KEY = "djangoCourseProgress";

let completedTopics = JSON.parse(
    localStorage.getItem(STORAGE_KEY)
) || {};


// ==========================================
// 4. INDEXEDDB FOR MODULE FILES
// ==========================================

let db;

const request = indexedDB.open("DjangoLearningFiles", 1);

request.onupgradeneeded = function (event) {

    db = event.target.result;

    if (!db.objectStoreNames.contains("files")) {

        db.createObjectStore("files", {
            keyPath: "id"
        });

    }

};

request.onsuccess = function (event) {

    db = event.target.result;

    renderModules();

};

request.onerror = function () {

    alert("Unable to open file storage.");

};


// ==========================================
// 5. SAVE PROGRESS
// ==========================================

function saveProgress() {

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(completedTopics)
    );

}


// ==========================================
// 6. SAVE MODULES
// ==========================================

function saveModules() {

    localStorage.setItem(
        MODULES_STORAGE_KEY,
        JSON.stringify(modules)
    );

}


// ==========================================
// 7. RENDER ALL MODULES
// ==========================================

function renderModules() {

    const container = document.getElementById("modulesContainer");

    container.innerHTML = "";

    modules.forEach((module, moduleIndex) => {

        let completed = 0;

        module.topics.forEach((topic, topicIndex) => {

            const id = `${moduleIndex}-${topicIndex}`;

            if (completedTopics[id]) {

                completed++;

            }

        });


        // Module Card

        const moduleCard = document.createElement("section");

        moduleCard.className = "module";


        // Module Header

        const moduleHeader = document.createElement("div");

        moduleHeader.className = "module-header";

        const heading = document.createElement("h2");

        heading.textContent = module.title;

        const count = document.createElement("span");

        count.className = "module-count";

        count.textContent = `${completed}/${module.topics.length}`;

        moduleHeader.append(heading, count);

        moduleCard.appendChild(moduleHeader);


        // ==================================
        // TOPIC CHECKBOXES
        // ==================================

        module.topics.forEach((topic, topicIndex) => {

            const id = `${moduleIndex}-${topicIndex}`;

            const topicCard = document.createElement("div");

            topicCard.className = "topic";

            if (completedTopics[id]) {

                topicCard.classList.add("completed");

            }

            const label = document.createElement("label");

            const checkbox = document.createElement("input");

            checkbox.type = "checkbox";

            checkbox.checked = !!completedTopics[id];

            const text = document.createElement("span");

            text.textContent = topic;

            label.append(checkbox, text);

            topicCard.appendChild(label);


            // Checkbox Event

            checkbox.addEventListener("change", function () {

                if (checkbox.checked) {

                    completedTopics[id] = true;

                } else {

                    delete completedTopics[id];

                }

                saveProgress();

                renderModules();

            });

            moduleCard.appendChild(topicCard);

        });


        // ==================================
        // ADD NEW TOPIC / SUBMODULE
        // ==================================

        const addTopicSection = document.createElement("div");

        addTopicSection.className = "add-topic-section";

        const topicInput = document.createElement("input");

        topicInput.type = "text";

        topicInput.placeholder = "Enter new topic / submodule name";

        const addTopicButton = document.createElement("button");

        addTopicButton.className = "add-topic-btn";

        addTopicButton.textContent = "+ Add Topic";


        addTopicButton.addEventListener("click", function () {

            addNewTopic(moduleIndex, topicInput);

        });


        // Allow Enter key to add topic

        topicInput.addEventListener("keydown", function (event) {

            if (event.key === "Enter") {

                addNewTopic(moduleIndex, topicInput);

            }

        });


        addTopicSection.append(
            topicInput,
            addTopicButton
        );

        moduleCard.appendChild(addTopicSection);


        // ==================================
        // MODULE LEVEL FILE UPLOAD
        // ==================================

        const resourceSection = document.createElement("div");

        resourceSection.className = "file-section";


        const resourceTitle = document.createElement("h3");

        resourceTitle.textContent = "📁 Module Resources";


        const fileInput = document.createElement("input");

        fileInput.type = "file";

        fileInput.multiple = true;

        fileInput.accept =
            ".zip,.pdf,.doc,.docx,.ppt,.pptx,.txt,.py,.html,.css,.js,.xlsx,.csv,.jpg,.png";

        fileInput.className = "file-input";

        fileInput.id = `module-files-${moduleIndex}`;


        const uploadLabel = document.createElement("label");

        uploadLabel.className = "upload-btn";

        uploadLabel.htmlFor = fileInput.id;

        uploadLabel.textContent = "+ Upload Module Files";


        const fileList = document.createElement("div");

        fileList.className = "file-list";


        resourceSection.append(
            resourceTitle,
            uploadLabel,
            fileInput,
            fileList
        );

        moduleCard.appendChild(resourceSection);


        // ==================================
        // UPLOAD EVENT
        // ==================================

        fileInput.addEventListener("change", async function () {

            const selectedFiles = Array.from(fileInput.files);

            try {

                for (const file of selectedFiles) {

                    const record = {

                        id: crypto.randomUUID(),

                        moduleId: moduleIndex,

                        name: file.name,

                        file: file,

                        size: file.size

                    };

                    await new Promise((resolve, reject) => {

                        const transaction = db.transaction(
                            "files",
                            "readwrite"
                        );

                        transaction.objectStore("files").add(record);

                        transaction.oncomplete = resolve;

                        transaction.onerror = reject;

                        transaction.onabort = reject;

                    });

                }

                renderModules();

            } catch (error) {

                console.error("File upload failed:", error);

                alert("Unable to upload the selected files.");

            }

        });


        // Load existing module files

        loadFiles(moduleIndex, fileList);


        container.appendChild(moduleCard);

    });


    updateProgress();

}


// ==========================================
// 8. ADD NEW TOPIC
// ==========================================

function addNewTopic(moduleIndex, input) {

    const topicName = input.value.trim();

    if (topicName === "") {

        alert("Please enter a topic name.");

        return;

    }

    modules[moduleIndex].topics.push(topicName);

    saveModules();

    input.value = "";

    renderModules();

}


// ==========================================
// 9. ADD NEW MODULE
// ==========================================

document.getElementById("addModuleBtn").addEventListener("click", function () {

    const input = document.getElementById("moduleName");

    const moduleName = input.value.trim();

    if (moduleName === "") {

        alert("Please enter a module name.");

        return;

    }

    const newModule = {

        title: moduleName,

        topics: []

    };

    modules.push(newModule);

    saveModules();

    input.value = "";

    renderModules();

    alert("New module added successfully!");

});


// Allow Enter key to add module

document.getElementById("moduleName").addEventListener("keydown", function (event) {

    if (event.key === "Enter") {

        document.getElementById("addModuleBtn").click();

    }

});


// ==========================================
// 10. LOAD MODULE FILES
// ==========================================

function loadFiles(moduleId, fileList) {

    const transaction = db.transaction("files", "readonly");

    const store = transaction.objectStore("files");

    const request = store.getAll();

    request.onsuccess = function () {

        fileList.innerHTML = "";

        const moduleFiles = request.result.filter(
            file => file.moduleId === moduleId
        );


        if (moduleFiles.length === 0) {

            const empty = document.createElement("p");

            empty.className = "empty-files";

            empty.textContent = "No files uploaded yet.";

            fileList.appendChild(empty);

            return;

        }


        moduleFiles.forEach(file => {

            const item = document.createElement("div");

            item.className = "file-item";


            const name = document.createElement("span");

            name.className = "file-name";

            name.textContent =
                `${file.name} (${formatSize(file.size)})`;


            const actions = document.createElement("div");

            actions.className = "file-actions";


            // Download Button

            const download = document.createElement("button");

            download.className = "download-btn";

            download.textContent = "Download";

            download.addEventListener("click", function () {

                downloadFile(file);

            });


            // Delete Button

            const deleteButton = document.createElement("button");

            deleteButton.className = "delete-btn";

            deleteButton.textContent = "Delete";

            deleteButton.addEventListener("click", function () {

                deleteFile(file.id);

            });


            actions.append(download, deleteButton);

            item.append(name, actions);

            fileList.appendChild(item);

        });

    };

}


// ==========================================
// 11. DOWNLOAD FILE
// ==========================================

function downloadFile(file) {

    const url = URL.createObjectURL(file.file);

    const link = document.createElement("a");

    link.href = url;

    link.download = file.name;

    document.body.appendChild(link);

    link.click();

    link.remove();

    setTimeout(() => {

        URL.revokeObjectURL(url);

    }, 1000);

}


// ==========================================
// 12. DELETE FILE
// ==========================================

function deleteFile(fileId) {

    const confirmation = confirm(
        "Are you sure you want to delete this file?"
    );

    if (!confirmation) {

        return;

    }

    const transaction = db.transaction("files", "readwrite");

    transaction.objectStore("files").delete(fileId);

    transaction.oncomplete = function () {

        renderModules();

    };

}


// ==========================================
// 13. FILE SIZE FORMAT
// ==========================================

function formatSize(bytes) {

    if (bytes < 1024) {

        return bytes + " B";

    }

    if (bytes < 1024 * 1024) {

        return (bytes / 1024).toFixed(2) + " KB";

    }

    return (bytes / (1024 * 1024)).toFixed(2) + " MB";

}


// ==========================================
// 14. UPDATE OVERALL PROGRESS
// ==========================================

function updateProgress() {

    let totalTopics = 0;

    let completed = 0;


    modules.forEach((module, moduleIndex) => {

        module.topics.forEach((topic, topicIndex) => {

            totalTopics++;

            const id = `${moduleIndex}-${topicIndex}`;

            if (completedTopics[id]) {

                completed++;

            }

        });

    });


    const percentage = totalTopics === 0
        ? 0
        : Math.round((completed / totalTopics) * 100);


    document.getElementById("overallCount").textContent =
        `${completed}/${totalTopics}`;

    document.getElementById("percentage").textContent =
        `${percentage}%`;

    document.getElementById("overallBar").style.width =
        `${percentage}%`;

}


// ==========================================
// 15. INITIAL PROGRESS – 10/60
// ==========================================

// Set the first 10 topics as completed
// only when the tracker is opened for the first time.

if (localStorage.getItem(STORAGE_KEY) === null) {

    for (let i = 0; i < 5; i++) {

        completedTopics[`0-${i}`] = true;

    }

    for (let i = 0; i < 5; i++) {

        completedTopics[`1-${i}`] = true;

    }

    saveProgress();

}