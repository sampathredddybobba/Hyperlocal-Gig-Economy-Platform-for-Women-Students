const jobs = [
    {
        title: "Beautician",
        cat: "part",
        salary: 12000,
        img: "https://images.pexels.com/photos/3992874/pexels-photo-3992874.jpeg"
    },
    {
        title: "Data Entry",
        cat: "work",
        salary: 18000,
        img: "https://images.pexels.com/photos/669615/pexels-photo-669615.jpeg"
    },
    {
        title: "Tutor",
        cat: "part",
        salary: 8000,
        img: "https://images.pexels.com/photos/4145190/pexels-photo-4145190.jpeg"
    },
    {
        title: "Receptionist",
        cat: "full",
        salary: 15000,
        img: "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg"
    },
    {
        title: "Tailor",
        cat: "part",
        salary: 14000,
        img: "https://images.pexels.com/photos/4620843/pexels-photo-4620843.jpeg"
    },
    {
        title: "Cooking",
        cat: "work",
        salary: 22000,
        img: "https://images.pexels.com/photos/376464/pexels-photo-376464.jpeg"
    },
    {
        title: "Designer",
        cat: "work",
        salary: 30000,
        img: "https://images.pexels.com/photos/196645/pexels-photo-196645.jpeg"
    }
];

let generatedOTP = "";
let currentList = [...jobs];

function sendOTP() {
    const mobile = document.getElementById("mobile").value.trim();

    if (!/^\d{10}$/.test(mobile)) {
        alert("Enter a valid 10-digit mobile number");
        return;
    }

    generatedOTP = String(Math.floor(1000 + Math.random() * 9000));
    alert("Demo OTP: " + generatedOTP);

    document.getElementById("otpBox").style.display = "block";
}

function verifyOTP() {
    const userOTP = document.getElementById("otp").value.trim();

    if (userOTP === generatedOTP) {
        document.getElementById("login").classList.add("hidden");
        document.getElementById("jobs").classList.remove("hidden");
        loadJobs(currentList);
    } else {
        alert("Wrong OTP");
    }
}

function getIcon(cat) {
    if (cat === "work") return "🏠";
    if (cat === "part") return "🕒";
    return "🏢";
}

function loadJobs(list) {
    currentList = list;

    const container = document.getElementById("jobCards");
    container.innerHTML = "";

    if (list.length === 0) {
        container.innerHTML = "<p>No jobs found.</p>";
        return;
    }

    list.forEach((job, index) => {
        container.innerHTML += `
            <div class="card" onclick="showDetails(${index})">
                <img src="${job.img}" alt="${job.title}" />
                <h3>${getIcon(job.cat)} ${job.title}</h3>
                <p>₹${job.salary}</p>
                <div class="tag">${job.cat}</div>
            </div>
        `;
    });
}

function filterJobs() {
    const search = document.getElementById("search").value.toLowerCase();
    const category = document.getElementById("category").value;
    const salary = document.getElementById("salary").value;

    const filtered = jobs.filter(job => {
        const matchSearch = job.title.toLowerCase().includes(search);
        const matchCategory = category === "all" || job.cat === category;

        let matchSalary = true;

        if (salary === "low") {
            matchSalary = job.salary < 10000;
        } else if (salary === "mid") {
            matchSalary = job.salary >= 10000 && job.salary <= 20000;
        } else if (salary === "high") {
            matchSalary = job.salary > 20000;
        }

        return matchSearch && matchCategory && matchSalary;
    });

    loadJobs(filtered);
}

function showDetails(index) {
    const job = currentList[index];

    document.getElementById("jobs").classList.add("hidden");
    document.getElementById("details").classList.remove("hidden");

    document.getElementById("details").innerHTML = `
        <div class="box">
            <h2>${job.title}</h2>
            <img src="${job.img}" class="details-img" alt="${job.title}" />
            <p><b>Salary:</b> ₹${job.salary}</p>
            <p><b>Type:</b> ${job.cat}</p>
            <button onclick="apply()">Apply</button>
            <br /><br />
            <button onclick="back()">Back</button>
        </div>
    `;
}

function apply() {
    document.getElementById("details").classList.add("hidden");
    document.getElementById("applyForm").classList.remove("hidden");
}

function submitForm() {
    const name = document.getElementById("name").value.trim();

    if (!name) {
        alert("Please enter your name");
        return;
    }

    alert("Applied Successfully 💙");
    backToJobs();
}

function back() {
    document.getElementById("details").classList.add("hidden");
    document.getElementById("jobs").classList.remove("hidden");
}

function backToJobs() {
    document.getElementById("applyForm").classList.add("hidden");
    document.getElementById("jobs").classList.remove("hidden");
}
