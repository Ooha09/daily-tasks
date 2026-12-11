
// ==========================================
// USER MANAGEMENT DASHBOARD
// Using DummyJSON Fetch API
// ==========================================

// API URL
const API_URL = "https://dummyjson.com/users";

// Global variables
let allUsers = [];
let filteredUsers = [];
let currentPage = 1;

const usersPerPage = 10;


// ==========================================
// DOM ELEMENTS
// ==========================================

const userContainer = document.getElementById("userContainer");
const searchInput = document.getElementById("searchInput");

const genderFilter = document.getElementById("genderFilter");
const ageFilter = document.getElementById("ageFilter");
const departmentFilter = document.getElementById("departmentFilter");
const sortFilter = document.getElementById("sortFilter");

const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

const pageInfo = document.getElementById("pageInfo");
const resultCount = document.getElementById("resultCount");

const loadingMessage = document.getElementById("loadingMessage");
const errorMessage = document.getElementById("errorMessage");

const refreshBtn = document.getElementById("refreshBtn");

const userModal = document.getElementById("userModal");
const modalBody = document.getElementById("modalBody");
const closeModal = document.getElementById("closeModal");


// ==========================================
// 1. FETCH USERS FROM API
// ==========================================

async function fetchUsers() {

    loadingMessage.style.display = "block";
    loadingMessage.textContent = "Loading users...";

    errorMessage.textContent = "";
    userContainer.innerHTML = "";

    refreshBtn.disabled = true;

    try {

        allUsers = [];

        let skip = 0;
        let total = Infinity;

        // Fetch users in batches of 10
        while (skip < total) {

            const response = await fetch(
                `${API_URL}?limit=10&skip=${skip}`
            );

            // Check HTTP response
            if (!response.ok) {
                throw new Error("Unable to fetch user data.");
            }

            // Convert response into JSON
            const data = await response.json();

            // Retrieve users array
            const users = data.users;

            if (!Array.isArray(users)) {
                throw new Error("Invalid API response.");
            }

            // Add users to the main array
            allUsers.push(...users);

            total = data.total;
            skip += users.length;

            if (users.length === 0) {
                break;
            }
        }

        // Load department options
        loadDepartments();

        // Display statistics
        updateStatistics();

        // Apply search, filters and sorting
        applyFilters();

    } catch (error) {

        console.error("Fetch Error:", error);

        errorMessage.textContent =
            "Failed to load users. Please check your internet connection and try again.";

        resultCount.textContent = "Unable to load users.";

        pageInfo.textContent = "Page 0";

        prevBtn.disabled = true;
        nextBtn.disabled = true;

        userContainer.innerHTML = "";

    } finally {

        loadingMessage.style.display = "none";

        refreshBtn.disabled = false;
    }
}


// ==========================================
// 2. LOAD DEPARTMENT FILTER
// ==========================================

function loadDepartments() {

    departmentFilter.innerHTML =
        '<option value="">All Departments</option>';

    const departments = [
        ...new Set(
            allUsers.map(user => user.company.department)
        )
    ].sort();

    departments.forEach(department => {

        const option = document.createElement("option");

        option.value = department;
        option.textContent = department;

        departmentFilter.appendChild(option);
    });
}


// ==========================================
// 3. UPDATE DASHBOARD STATISTICS
// ==========================================

function updateStatistics() {

    const maleCount = allUsers.filter(
        user => user.gender.toLowerCase() === "male"
    ).length;

    const femaleCount = allUsers.filter(
        user => user.gender.toLowerCase() === "female"
    ).length;

    const departments = {};

    allUsers.forEach(user => {

        const department = user.company.department;

        departments[department] =
            (departments[department] || 0) + 1;
    });

    document.getElementById("totalUsers").textContent =
        allUsers.length;

    document.getElementById("maleUsers").textContent =
        maleCount;

    document.getElementById("femaleUsers").textContent =
        femaleCount;

    document.getElementById("totalDepartments").textContent =
        Object.keys(departments).length;

    // Department-wise user count
    const departmentStats =
        document.getElementById("departmentStats");

    departmentStats.innerHTML = "";

    Object.entries(departments)
        .sort((a, b) => a[0].localeCompare(b[0]))
        .forEach(([department, count]) => {

            const item = document.createElement("div");

            item.className = "department-item";

            item.textContent = `${department}: ${count} users`;

            departmentStats.appendChild(item);
        });
}


// ==========================================
// 4. SEARCH, FILTER AND SORT USERS
// ==========================================

function applyFilters() {

    const searchText =
        searchInput.value.trim().toLowerCase();

    const selectedGender = genderFilter.value;
    const selectedAge = ageFilter.value;
    const selectedDepartment = departmentFilter.value;
    const selectedSort = sortFilter.value;

    // Search and filter
    filteredUsers = allUsers.filter(user => {

        const fullName =
            `${user.firstName} ${user.lastName}`.toLowerCase();

        const matchesSearch =
            fullName.includes(searchText);

        const matchesGender =
            !selectedGender ||
            user.gender.toLowerCase() === selectedGender;

        let matchesAge = true;

        if (selectedAge === "above") {
            matchesAge = user.age > 30;
        }

        if (selectedAge === "below") {
            matchesAge = user.age < 30;
        }

        const matchesDepartment =
            !selectedDepartment ||
            user.company.department === selectedDepartment;

        return (
            matchesSearch &&
            matchesGender &&
            matchesAge &&
            matchesDepartment
        );
    });

    // Sorting
    if (selectedSort === "nameAsc") {

        filteredUsers.sort((a, b) =>
            a.firstName.localeCompare(b.firstName)
        );

    } else if (selectedSort === "nameDesc") {

        filteredUsers.sort((a, b) =>
            b.firstName.localeCompare(a.firstName)
        );

    } else if (selectedSort === "ageAsc") {

        filteredUsers.sort((a, b) =>
            a.age - b.age
        );

    } else if (selectedSort === "ageDesc") {

        filteredUsers.sort((a, b) =>
            b.age - a.age
        );
    }

    // Reset to first page after changing filters
    currentPage = 1;

    displayUsers();
}


// ==========================================
// 5. DISPLAY USER CARDS
// ==========================================

function displayUsers() {

    userContainer.innerHTML = "";

    const totalPages = Math.ceil(
        filteredUsers.length / usersPerPage
    );

    if (filteredUsers.length === 0) {

        const message = document.createElement("div");

        message.className = "no-users";

        message.textContent =
            "No users found. Please try another search or filter.";

        userContainer.appendChild(message);

        resultCount.textContent = "0 users found";

        pageInfo.textContent = "Page 0";

        prevBtn.disabled = true;
        nextBtn.disabled = true;

        return;
    }

    // Calculate pagination
    const startIndex =
        (currentPage - 1) * usersPerPage;

    const endIndex = startIndex + usersPerPage;

    const currentUsers =
        filteredUsers.slice(startIndex, endIndex);

    // Create cards dynamically
    currentUsers.forEach(user => {

        const card = document.createElement("div");

        card.className = "user-card";

        // User top section
        const userTop = document.createElement("div");

        userTop.className = "user-top";

        const image = document.createElement("img");

        image.className = "user-image";
        image.src = user.image;
        image.alt = `${user.firstName} ${user.lastName}`;

        const nameSection = document.createElement("div");

        const name = document.createElement("h3");

        name.className = "user-name";

        name.textContent =
            `${user.firstName} ${user.lastName}`;

        const id = document.createElement("p");

        id.className = "user-id";

        id.textContent = `User ID: ${user.id}`;

        nameSection.append(name, id);

        userTop.append(image, nameSection);

        // User information
        const info = document.createElement("div");

        info.className = "user-info";

        addInfo(info, "Age", user.age);

        addInfo(info, "Gender", user.gender);

        addInfo(info, "Email", user.email);

        addInfo(info, "Phone", user.phone);

        addInfo(info, "Address", getAddress(user));

        addInfo(info, "Company", user.company.name);

        // View Details button
        const viewButton = document.createElement("button");

        viewButton.className = "view-btn";

        viewButton.textContent = "View Details";

        viewButton.addEventListener("click", () => {
            showUserDetails(user);
        });

        // Append all elements
        card.append(userTop, info, viewButton);

        userContainer.appendChild(card);
    });

    // Update pagination information
    resultCount.textContent =
        `Showing ${startIndex + 1}-${Math.min(endIndex, filteredUsers.length)} of ${filteredUsers.length} users`;

    pageInfo.textContent =
        `Page ${currentPage} of ${totalPages}`;

    prevBtn.disabled = currentPage === 1;

    nextBtn.disabled = currentPage === totalPages;
}


// ==========================================
// HELPER FUNCTION FOR USER INFORMATION
// ==========================================

function addInfo(container, label, value) {

    const paragraph = document.createElement("p");

    const strong = document.createElement("strong");

    strong.textContent = `${label}: `;

    const text = document.createElement("span");

    text.textContent = value ?? "Not available";

    paragraph.append(strong, text);

    container.appendChild(paragraph);
}


// ==========================================
// HELPER FUNCTION FOR ADDRESS
// ==========================================

function getAddress(user) {

    const address = user.address;

    return [
        address.address,
        address.city,
        address.state,
        address.postalCode,
        address.country
    ].filter(Boolean).join(", ");
}


// ==========================================
// 6. VIEW COMPLETE USER DETAILS
// ==========================================

function showUserDetails(user) {

    modalBody.innerHTML = "";

    const details = [
        ["User ID", user.id],
        ["First Name", user.firstName],
        ["Last Name", user.lastName],
        ["Age", user.age],
        ["Gender", user.gender],
        ["Email", user.email],
        ["Phone", user.phone],
        ["Address", getAddress(user)],
        ["Company", user.company.name],
        ["Department", user.company.department],
        ["Job Title", user.company.title],
        ["University", user.university],
        ["Username", user.username],
        ["Birth Date", user.birthDate]
    ];

    // Create modal details dynamically
    details.forEach(([label, value]) => {

        const paragraph = document.createElement("p");

        const strong = document.createElement("strong");

        strong.textContent = `${label}: `;

        const span = document.createElement("span");

        span.textContent = value ?? "Not available";

        paragraph.append(strong, span);

        modalBody.appendChild(paragraph);
    });

    userModal.style.display = "flex";
}


// ==========================================
// 7. CLOSE MODAL
// ==========================================

closeModal.addEventListener("click", () => {

    userModal.style.display = "none";
});

userModal.addEventListener("click", event => {

    if (event.target === userModal) {

        userModal.style.display = "none";
    }
});


// ==========================================
// 8. PAGINATION
// ==========================================

nextBtn.addEventListener("click", () => {

    const totalPages = Math.ceil(
        filteredUsers.length / usersPerPage
    );

    if (currentPage < totalPages) {

        currentPage++;

        displayUsers();
    }
});


prevBtn.addEventListener("click", () => {

    if (currentPage > 1) {

        currentPage--;

        displayUsers();
    }
});


// ==========================================
// 9. EVENT LISTENERS
// ==========================================

searchInput.addEventListener("input", applyFilters);

genderFilter.addEventListener("change", applyFilters);

ageFilter.addEventListener("change", applyFilters);

departmentFilter.addEventListener("change", applyFilters);

sortFilter.addEventListener("change", applyFilters);


// ==========================================
// 10. REFRESH DATA
// ==========================================

refreshBtn.addEventListener("click", () => {

    searchInput.value = "";

    genderFilter.value = "";

    ageFilter.value = "";

    departmentFilter.value = "";

    sortFilter.value = "";

    currentPage = 1;

    fetchUsers();
});


// ==========================================
// 11. INITIAL API CALL
// ==========================================

fetchUsers();

