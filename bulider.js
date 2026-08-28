




document.addEventListener("DOMContentLoaded", () => {


    /* =====================================================
       ELEMENTS
    ===================================================== */

    const preview = document.getElementById("cvPreview");

    const photoInput =
        document.getElementById("photoInput");

    const previewPhoto =
        document.getElementById("previewPhoto");

    const photoPlaceholder =
        document.getElementById("photoPlaceholder");

    const removePhoto =
        document.getElementById("removePhoto");


    /* =====================================================
       LIVE TEXT CONNECTIONS
    ===================================================== */

    const fields = [

        {
            input: "nameInput",
            output: "previewName",
            fallback: "Your Name"
        },

        {
            input: "titleInput",
            output: "previewTitle",
            fallback: "Professional Title"
        },

        {
            input: "emailInput",
            output: "previewEmail",
            fallback: "your@email.com"
        },

        {
            input: "phoneInput",
            output: "previewPhone",
            fallback: "+92 300 0000000"
        },

        {
            input: "locationInput",
            output: "previewLocation",
            fallback: "Pakistan"
        },

        {
            input: "summaryInput",
            output: "previewSummary",
            fallback: "Your professional summary will appear here. Add a short introduction about yourself."
        },

        {
            input: "jobInput",
            output: "previewJob",
            fallback: "Job Title"
        },

        {
            input: "datesInput",
            output: "previewDates",
            fallback: "2024 — Present"
        },

        {
            input: "companyInput",
            output: "previewCompany",
            fallback: "Company Name"
        },

        {
            input: "experienceInput",
            output: "previewExperience",
            fallback: "Your experience description will appear here."
        },

        {
            input: "degreeInput",
            output: "previewDegree",
            fallback: "Bachelor's Degree"
        },

        {
            input: "institutionInput",
            output: "previewInstitution",
            fallback: "University Name"
        }

    ];


    /* =====================================================
       CONNECT INPUT → LIVE PREVIEW
    ===================================================== */

    fields.forEach(field => {

        const input =
            document.getElementById(field.input);

        const output =
            document.getElementById(field.output);

        if (!input || !output) return;


        input.addEventListener("input", () => {

            const value =
                input.value.trim();

            output.textContent =
                value || field.fallback;

        });

    });


    /* =====================================================
       EDUCATION DATES
    ===================================================== */

    const startYear =
        document.getElementById("startYearInput");

    const endYear =
        document.getElementById("endYearInput");

    const educationDates =
        document.getElementById("previewEducationDates");


    function updateEducationDates() {

        const start =
            startYear.value.trim() || "2022";

        const end =
            endYear.value.trim() || "2026";

        educationDates.textContent =
            `${start} — ${end}`;
    }


    startYear.addEventListener(
        "input",
        updateEducationDates
    );

    endYear.addEventListener(
        "input",
        updateEducationDates
    );


    /* =====================================================
       SKILLS
    ===================================================== */

    const skillsInput =
        document.getElementById("skillsInput");

    const skillsOutput =
        document.getElementById("previewSkills");


    skillsInput.addEventListener("input", () => {

        const skills =
            skillsInput.value
                .split(",")
                .map(skill => skill.trim())
                .filter(Boolean);


        skillsOutput.textContent =
            skills.length
                ? skills.join(" · ")
                : "JavaScript · React · HTML · CSS";

    });


    /* =====================================================
       LANGUAGES
    ===================================================== */

    const languagesInput =
        document.getElementById("languagesInput");

    const languagesOutput =
        document.getElementById("previewLanguages");


    languagesInput.addEventListener("input", () => {

        const languages =
            languagesInput.value
                .split(",")
                .map(language => language.trim())
                .filter(Boolean);


        languagesOutput.textContent =
            languages.length
                ? languages.join(" · ")
                : "English · Urdu";

    });


    /* =====================================================
       PHOTO UPLOAD
    ===================================================== */

    photoInput.addEventListener("change", () => {

        const file =
            photoInput.files[0];

        if (!file) return;


        if (!file.type.startsWith("image/")) {

            alert("Please select a JPG or PNG image.");

            photoInput.value = "";

            return;
        }


        const reader =
            new FileReader();


        reader.onload = event => {

            previewPhoto.src =
                event.target.result;

            previewPhoto.style.display =
                "block";

            photoPlaceholder.style.display =
                "none";

        };


        reader.readAsDataURL(file);

    });


    /* =====================================================
       REMOVE PHOTO
    ===================================================== */

    removePhoto.addEventListener("click", () => {

        photoInput.value = "";

        previewPhoto.src = "";

        previewPhoto.style.display =
            "none";

        photoPlaceholder.style.display =
            "flex";

    });


    /* =====================================================
       TEMPLATE SWITCHING
    ===================================================== */

    const templateButtons =
        document.querySelectorAll(
            ".template-option"
        );


    templateButtons.forEach(button => {

        button.addEventListener("click", () => {


            /* Remove active */

            templateButtons.forEach(btn => {

                btn.classList.remove("active");

            });


            /* Activate clicked */

            button.classList.add("active");


            /* Get template */

            const template =
                button.dataset.template;


            /* Change REAL CV */

            preview.className =
                `cv-paper ${template}`;


            console.log(
                "Selected template:",
                template
            );

        });

    });


    /* =====================================================
       DOWNLOAD
    ===================================================== */
document
    .getElementById("downloadButton")
    .addEventListener("click", async () => {

        const button =
            document.getElementById("downloadButton");

        const cv =
            document.getElementById("cvPreview");

        button.textContent = "Creating PDF...";
        button.disabled = true;

        const options = {
            margin: 0,
            filename: "my-cv.pdf",

            image: {
                type: "jpeg",
                quality: 0.98
            },

            html2canvas: {
                scale: 2,
                useCORS: true,
                backgroundColor: "#ffffff"
            },

            jsPDF: {
                unit: "px",
                format: [794, 1123],
                orientation: "portrait"
            }
        };

        try {

            await html2pdf()
                .set(options)
                .from(cv)
                .save();

        } catch (error) {

            console.error("PDF error:", error);

            alert(
                "Sorry, the PDF could not be created. Please try again."
            );

        } finally {

            button.textContent = "Download PDF";
            button.disabled = false;

        }

    });
    });