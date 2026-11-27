/* =====================================================
   PHYTOAI — MAIN SCRIPT
===================================================== */

document.addEventListener("DOMContentLoaded", () => {

    initMobileMenu();
    initNavScrollSpy();
    initNavSearch();
    initNotifications();
    initUploadAndDetection();
    initDiseaseSearch();
    initDiseaseLightbox();
    initHistory();
    initFeedback();
    initPremiumButton();

});

/* =====================================================
   PROFILE PANEL
===================================================== */

const profileBtn = document.getElementById("profileBtn");
const profilePanel = document.getElementById("profilePanel");
const profileOverlay = document.getElementById("profileOverlay");
const profileClose = document.getElementById("profileClose");
const logoutBtn = document.getElementById("logoutBtn");

if (profileBtn) {
    profileBtn.addEventListener("click", () => {
        profilePanel.classList.add("active");
        profileOverlay.classList.add("active");
    });
}

function closeProfile() {
    profilePanel?.classList.remove("active");
    profileOverlay?.classList.remove("active");
}

profileClose?.addEventListener("click", closeProfile);
profileOverlay?.addEventListener("click", closeProfile);

document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeProfile();
});

function loadProfile() {

    const savedUser = localStorage.getItem("phytoAIUser");
    if (!savedUser) return;

    try {

        const user = JSON.parse(savedUser);
        const email = user.email || "user@example.com";

        const emailElement = document.getElementById("profileEmail");
        if (emailElement) emailElement.textContent = email;

        const name = email.split("@")[0].replace(/[._-]/g, " ");

        const formattedName = name
            .split(" ")
            .map(word => word.charAt(0).toUpperCase() + word.slice(1))
            .join(" ");

        const nameElement = document.getElementById("profileName");
        if (nameElement) nameElement.textContent = formattedName;

        if (user.loginTime) {

            const lastActivity = document.getElementById("lastActivity");

            if (lastActivity) {
                const date = new Date(user.loginTime);
                lastActivity.textContent = date.toLocaleDateString();
            }

        }

    } catch (error) {
        console.log("Unable to load profile.");
    }

}

loadProfile();

logoutBtn?.addEventListener("click", () => {

    localStorage.removeItem("phytoAIUser");
    closeProfile();

    setTimeout(() => {
        window.location.href = "login.html";
    }, 300);

});


/* =========================================
   PLANT SHOWCASE ANIMATION
========================================= */

const plants = [
    {
        name: "Tomato",
        image: "asset/tomato.png",
        description: "Analyze tomato leaves and detect common diseases using AI."
    },
    {
        name: "Potato",
        image: "asset/potato.png",
        description: "Analyze potato leaves and identify possible diseases instantly."
    },
    {
        name: "Strawberry",
        image: "asset/strawberry.png",
        description: "Detect possible strawberry leaf diseases with AI-powered analysis."
    }
];

const plantImage = document.getElementById("plantImage");
const plantName = document.getElementById("plantName");
const plantDescription = document.getElementById("plantDescription");
const plantCounter = document.getElementById("plantCounter");
const plantDots = document.querySelectorAll(".plant-dot");

let currentPlant = 0;

function changePlant(index) {

    const plant = plants[index];

    plantImage.classList.add("change-out");

    setTimeout(function () {

        plantImage.src = plant.image;
        plantName.textContent = plant.name;
        plantDescription.textContent = plant.description;
        plantCounter.textContent = String(index + 1).padStart(2, "0");

        plantDots.forEach(dot => dot.classList.remove("active"));
        plantDots[index].classList.add("active");

        plantImage.classList.remove("change-out");
        plantImage.classList.add("change-in");

        setTimeout(() => plantImage.classList.remove("change-in"), 700);

    }, 500);

    currentPlant = index;

}

plantDots.forEach(dot => {

    dot.addEventListener("click", () => {
        changePlant(Number(dot.getAttribute("data-index")));
    });

});

setInterval(() => {
    changePlant((currentPlant + 1) % plants.length);
}, 4000);


/* =====================================================
   DISEASE DATABASE
===================================================== */

const DISEASES = [

    {
        id: "pepper-bacterial-spot",
        plant: "Pepper Bell",
        name: "Pepper Bell Bacterial Spot",
        latin: "Xanthomonas campestris",
        category: "bacterial",
        icon: "🦠",
        healthy: false,
        symptoms: [
            "Small dark or wet-looking spots appear on leaves.",
            "Yellow rings may form around the spots.",
            "Leaves may turn yellow and fall early."
        ],
        treatment: [
            "Remove and destroy infected leaves",
            "Avoid overhead watering",
            "Apply a copper-based bactericide",
            "Rotate crops each season"
        ],
        cause: "Caused by bacteria.It can spread through splashing water, dirty tools, or infected seeds and plants.",
        action: "Remove and destroy infected leaves, avoid overhead watering, and apply a copper-based bactericide."
    },
    {
        id: "pepper-healthy",
        plant: "Pepper Bell",
        name: "Pepper Bell Healthy",
        latin: "No pathogen detected",
        category: "healthy",
        icon: "🌿",
        healthy: true,
        symptoms: [
            "Leaves are evenly green.",
            "No spots, holes, or curling.",
            "Leaves look strong and healthy."
        ],
        treatment: [
            "Continue current watering schedule",
            "Maintain good air circulation",
            "Monitor weekly for early signs of stress"
        ],
        cause: "No clear disease was found. Good sunlight, watering and nutrition support healthy growth.",
        action: "Continue regular watering, provide appropriate sunlight and monitor the leaf regularly for changes."
    },
    {
        id: "potato-early-blight",
        plant: "Potato",
        name: "Potato Early Blight",
        latin: "Alternaria solani",
        category: "fungal",
        icon: "🍂",
        healthy: false,
        symptoms: [
            "Dark brown spots with concentric rings",
            "Yellowing tissue surrounding lesions",
            "Lower, older leaves affected first"
        ],
        treatment: [
            "Apply a fungicide labeled for early blight",
            "Remove infected foliage promptly",
            "Improve airflow between plants",
            "Avoid wetting leaves when watering"
        ],
        cause: "Caused by the fungus Alternaria solani, often triggered by warm, humid weather and stressed plants.",
        action: "Apply a fungicide labeled for early blight, remove infected foliage, and improve airflow between plants."
    },
    {
        id: "potato-late-blight",
        plant: "Potato",
        name: "Potato Late Blight",
        latin: "Phytophthora infestans",
        category: "fungal",
        icon: "🎯",
        healthy: false,
        symptoms: [
            "Dark, water-soaked lesions",
            "White fungal growth on leaf undersides",
            "Rapid spread in cool, wet weather"
        ],
        treatment: [
            "Apply fungicide immediately, spread is fast",
            "Remove and destroy affected plants",
            "Avoid overhead irrigation",
            "Ensure good field drainage"
        ],
        cause: "Caused by the water mold Phytophthora infestans, which spreads rapidly in cool, wet conditions.",
        action: "Apply fungicide immediately, remove and destroy affected plants, and avoid overhead irrigation."
    },
    {
        id: "potato-healthy",
        plant: "Potato",
        name: "Potato Healthy",
        latin: "No pathogen detected",
        category: "healthy",
        icon: "🌱",
        healthy: true,
        symptoms: [
            "Deep green, evenly colored leaves",
            "No lesions or wilting",
            "Normal upright growth"
        ],
        treatment: [
            "Maintain consistent watering",
            "Keep monitoring for pest activity",
            "Continue current fertilization plan"
        ],
        cause: "No obvious disease-related cause was detected. Good sunlight, watering and nutrition support healthy growth.",
        action: "Continue regular watering, provide appropriate sunlight and monitor the leaf regularly for changes."
    },
    {
        id: "tomato-bacterial-spot",
        plant: "Tomato",
        name: "Tomato Bacterial Spot",
        latin: "Xanthomonas spp.",
        category: "bacterial",
        icon: "🦠",
        healthy: false,
        symptoms: [
            "Small, dark, greasy-looking lesions",
            "Lesions may merge into larger patches",
            "Fruit can also show raised spots"
        ],
        treatment: [
            "Use copper-based sprays early",
            "Avoid working with wet plants",
            "Remove volunteer plants and debris",
            "Use disease-free seed and transplants"
        ],
        cause: "Spread by Xanthomonas bacteria through splashing water, contaminated tools, or infected transplants.",
        action: "Use copper-based sprays early, avoid working with wet plants, and remove infected debris."
    },
    {
        id: "tomato-early-blight",
        plant: "Tomato",
        name: "Tomato Early Blight",
        latin: "Alternaria solani",
        category: "fungal",
        icon: "🍂",
        healthy: false,
        symptoms: [
            "Brown spots with target-like rings",
            "Yellowing around older leaves",
            "Lower canopy affected first"
        ],
        treatment: [
            "Apply fungicide at first sign of spots",
            "Mulch soil to reduce spore splash",
            "Stake plants for better airflow",
            "Remove infected lower leaves"
        ],
        cause: "Caused by Alternaria solani, commonly appearing on stressed or older plants during warm, humid weather.",
        action: "Apply fungicide at the first sign of spots, mulch the soil, and remove infected lower leaves."
    },
    {
        id: "tomato-late-blight",
        plant: "Tomato",
        name: "Tomato Late Blight",
        latin: "Phytophthora infestans",
        category: "fungal",
        icon: "🎯",
        healthy: false,
        symptoms: [
            "Irregular, dark, greasy lesions",
            "Pale green to brown halos",
            "Can destroy foliage within days"
        ],
        treatment: [
            "Apply fungicide without delay",
            "Remove and bag infected material",
            "Avoid overhead watering",
            "Space plants for airflow"
        ],
        cause: "Caused by Phytophthora infestans, which spreads fast in cool, wet weather and can destroy plants within days.",
        action: "Apply fungicide without delay, remove and bag infected material, and avoid overhead watering."
    },
    {
        id: "tomato-leaf-mold",
        plant: "Tomato",
        name: "Tomato Leaf Mold",
        latin: "Passalora fulva",
        category: "fungal",
        icon: "🍃",
        healthy: false,
        symptoms: [
            "Pale yellow patches on upper leaf surface",
            "Olive-green to grey mold underneath",
            "Common in humid greenhouse conditions"
        ],
        treatment: [
            "Increase ventilation and reduce humidity",
            "Avoid overhead watering",
            "Apply a suitable fungicide",
            "Space plants to improve airflow"
        ],
        cause: "Caused by the fungus Passalora fulva, favored by high humidity and poor air circulation.",
        action: "Increase ventilation, reduce humidity, and apply a suitable fungicide."
    },
    {
        id: "tomato-septoria",
        plant: "Tomato",
        name: "Tomato Septoria Leaf Spot",
        latin: "Septoria lycopersici",
        category: "fungal",
        icon: "⚪",
        healthy: false,
        symptoms: [
            "Small circular spots with dark borders",
            "Grey or tan centers on spots",
            "Starts on lower, older leaves"
        ],
        treatment: [
            "Remove infected leaves quickly",
            "Apply fungicide on a regular schedule",
            "Water at the base, not the foliage",
            "Rotate crops annually"
        ],
        cause: "Caused by Septoria lycopersici, which thrives in warm, wet conditions and spreads via splashing water.",
        action: "Remove infected leaves quickly, apply fungicide on a regular schedule, and water at the base."
    },
    {
        id: "tomato-spider-mites",
        plant: "Tomato",
        name: "Tomato Spider Mites",
        latin: "Tetranychus urticae",
        category: "pest",
        icon: "🕷️",
        healthy: false,
        symptoms: [
            "Fine yellow speckling on leaves",
            "Faint webbing on leaf undersides",
            "Leaves may bronze and dry out"
        ],
        treatment: [
            "Spray leaves with water to dislodge mites",
            "Apply insecticidal soap or miticide",
            "Introduce natural predators like ladybugs",
            "Avoid excessive drought stress"
        ],
        cause: "Caused by tiny spider mites that thrive in hot, dry conditions and feed on the undersides of leaves.",
        action: "Spray leaves with water to dislodge mites, apply insecticidal soap, and introduce natural predators."
    },
    {
        id: "tomato-target-spot",
        plant: "Tomato",
        name: "Tomato Target Spot",
        latin: "Corynespora cassiicola",
        category: "fungal",
        icon: "🎯",
        healthy: false,
        symptoms: [
            "Circular lesions with target-like rings",
            "Lesions can appear on stems and fruit",
            "Spreads quickly in warm, humid weather"
        ],
        treatment: [
            "Apply a broad-spectrum fungicide",
            "Improve plant spacing and airflow",
            "Remove infected debris after harvest",
            "Avoid prolonged leaf wetness"
        ],
        cause: "Caused by Corynespora cassiicola, which spreads quickly in warm, humid weather.",
        action: "Apply a broad-spectrum fungicide, improve spacing and airflow, and remove infected debris."
    },
    {
        id: "tomato-yellow-leaf-curl",
        plant: "Tomato",
        name: "Tomato Yellow Leaf Curl Virus",
        latin: "Begomovirus",
        category: "viral",
        icon: "🧬",
        healthy: false,
        symptoms: [
            "Upward curling of leaves",
            "Yellowing along leaf margins",
            "Stunted plant growth"
        ],
        treatment: [
            "Remove and destroy infected plants",
            "Control whitefly populations, the main vector",
            "Use reflective mulch to deter whiteflies",
            "Choose resistant varieties when replanting"
        ],
        cause: "A viral infection transmitted primarily by whiteflies feeding on the plant.",
        action: "Remove and destroy infected plants, control whitefly populations, and use reflective mulch."
    },
    {
        id: "tomato-mosaic-virus",
        plant: "Tomato",
        name: "Tomato Mosaic Virus",
        latin: "Tobamovirus",
        category: "viral",
        icon: "🧬",
        healthy: false,
        symptoms: [
            "Mottled light and dark green patterns",
            "Distorted or narrow leaflets",
            "Reduced fruit yield and quality"
        ],
        treatment: [
            "Remove and destroy infected plants",
            "Disinfect tools between plants",
            "Wash hands before handling healthy plants",
            "Use certified virus-free seed"
        ],
        cause: "A viral infection spread through contaminated tools, hands, or infected seed.",
        action: "Remove and destroy infected plants, disinfect tools between uses, and use certified virus-free seed."
    },
    {
        id: "tomato-healthy",
        plant: "Tomato",
        name: "Tomato Healthy",
        latin: "No pathogen detected",
        category: "healthy",
        icon: "🌿",
        healthy: true,
        symptoms: [
            "Rich green, unblemished leaves",
            "No curling, spotting or wilting",
            "Vigorous, even growth"
        ],
        treatment: [
            "Maintain regular watering routine",
            "Continue balanced fertilization",
            "Inspect weekly for early symptoms"
        ],
        cause: "No obvious disease-related cause was detected. Good sunlight, watering and nutrition support healthy growth.",
        action: "Continue regular watering, provide appropriate sunlight and monitor the leaf regularly for changes."
    },

    {
        id: "apple-scab",
        plant: "Apple",
        name: "Apple Scab",
        latin: "Venturia inaequalis",
        category: "fungal",
        icon: "🍂",
        healthy: false,
        symptoms: [
            "Olive-green to black velvety spots on leaves",
            "Spots may merge and cause leaf curling",
            "Infected leaves can drop early",
        ],
        treatment: [
            "Apply a fungicide from bud break through early summer",
            "Rake and destroy fallen leaves each autumn",
            "Prune for better air circulation",
            "Choose scab-resistant varieties when replanting",
        ],
        cause: "Caused by the fungus Venturia inaequalis, which overwinters in fallen leaves and spreads in cool, wet spring weather.",
        action: "Apply fungicide starting at bud break, remove fallen leaves each autumn, and prune to improve airflow."
    },
    {
        id: "apple-black-rot",
        plant: "Apple",
        name: "Apple Black Rot",
        latin: "Botryosphaeria obtusa",
        category: "fungal",
        icon: "🍂",
        healthy: false,
        symptoms: [
            "Purple-bordered brown spots on leaves",
            "Concentric rings on fruit and cankers on limbs",
            "Leaves may show a 'frogeye' pattern",
        ],
        treatment: [
            "Prune out dead or cankered wood",
            "Remove mummified fruit from the tree and ground",
            "Apply fungicide during the growing season",
            "Avoid tree stress from drought or injury",
        ],
        cause: "Caused by the fungus Botryosphaeria obtusa, which infects through wounds and stressed or dead wood.",
        action: "Prune out cankered wood, remove mummified fruit, and apply fungicide through the season."
    },
    {
        id: "apple-cedar-apple-rust",
        plant: "Apple",
        name: "Cedar Apple Rust",
        latin: "Gymnosporangium juniperi-virginianae",
        category: "rust",
        icon: "🍂",
        healthy: false,
        symptoms: [
            "Bright yellow-orange spots on upper leaf surface",
            "Small raised cups on the underside of leaves",
            "Premature leaf drop in heavy infections",
        ],
        treatment: [
            "Apply fungicide from pink bud through early summer",
            "Remove nearby juniper or cedar hosts if possible",
            "Choose rust-resistant apple varieties",
            "Rake and dispose of infected leaves",
        ],
        cause: "A fungus that alternates between apple/crabapple and juniper hosts, spreading further in wet spring weather.",
        action: "Apply fungicide from bud break onward and remove nearby juniper hosts where practical."
    },
    {
        id: "apple-healthy",
        plant: "Apple",
        name: "Apple Healthy",
        latin: "No pathogen detected",
        category: "healthy",
        icon: "🌿",
        healthy: true,
        symptoms: [
            "Uniform, healthy leaf coloration",
            "No spots, holes, curling, or discoloration",
            "Normal, vigorous growth",
        ],
        treatment: [
            "Continue current watering schedule",
            "Maintain good air circulation",
            "Monitor weekly for early signs of stress",
        ],
        cause: "No obvious disease-related cause was detected. Good sunlight, watering and nutrition support healthy growth.",
        action: "Continue regular watering, provide appropriate sunlight, and monitor the leaf regularly for changes."
    },
    {
        id: "brinjal-healthy",
        plant: "Brinjal",
        name: "Brinjal Healthy Leaves",
        latin: "No pathogen detected",
        category: "healthy",
        icon: "🌿",
        healthy: true,
        symptoms: [
            "Uniform, healthy leaf coloration",
            "No spots, holes, curling, or discoloration",
            "Normal, vigorous growth",
        ],
        treatment: [
            "Continue current watering schedule",
            "Maintain good air circulation",
            "Monitor weekly for early signs of stress",
        ],
        cause: "No obvious disease-related cause was detected. Good sunlight, watering and nutrition support healthy growth.",
        action: "Continue regular watering, provide appropriate sunlight, and monitor the leaf regularly for changes."
    },
    {
        id: "brinjal-little-leaf",
        plant: "Brinjal",
        name: "Brinjal Little Leaf",
        latin: "",
        category: "other",
        icon: "🍂",
        healthy: false,
        symptoms: [
            "Small, pale, narrow leaves clustered at shoot tips",
            "Excessive branching with a bushy, stunted appearance",
            "Little to no fruit set",
        ],
        treatment: [
            "Remove and destroy infected plants promptly",
            "Control leafhoppers, the main carrier of the phytoplasma",
            "Use reflective mulch to deter vector insects",
            "Avoid planting near known infected fields",
        ],
        cause: "A phytoplasma disease spread mainly by leafhoppers, causing abnormal shoot and leaf development.",
        action: "Remove infected plants and control leafhopper populations, the main vector, promptly."
    },
    {
        id: "brinjal-phomopsis-blight",
        plant: "Brinjal",
        name: "Brinjal Phomopsis Blight",
        latin: "",
        category: "fungal",
        icon: "🍂",
        healthy: false,
        symptoms: [
            "Circular tan-to-grey spots with dark margins",
            "Blighted, wilting shoot tips",
            "Fruit rot with sunken lesions in storage",
        ],
        treatment: [
            "Remove and destroy infected plant debris",
            "Apply a recommended fungicide on a spray schedule",
            "Practice crop rotation with non-host crops",
            "Use certified disease-free seed or transplants",
        ],
        cause: "Caused by the fungus Phomopsis vexans, favored by warm, humid weather and infected plant debris.",
        action: "Remove infected debris, rotate crops, and apply fungicide on a regular spray schedule."
    },
    {
        id: "cauliflower-black-rot",
        plant: "Cauliflower",
        name: "Cauliflower Black Rot",
        latin: "Xanthomonas campestris",
        category: "bacterial",
        icon: "🦠",
        healthy: false,
        symptoms: [
            "Yellow V-shaped lesions starting at leaf edges",
            "Blackened veins visible within the lesions",
            "Wilting and stunted head development",
        ],
        treatment: [
            "Use certified disease-free seed",
            "Avoid overhead irrigation and working in wet fields",
            "Rotate crops away from brassicas for 2–3 years",
            "Remove and destroy infected plant debris",
        ],
        cause: "Caused by the bacterium Xanthomonas campestris, which spreads through water splash and contaminated seed.",
        action: "Use disease-free seed, avoid overhead watering, and rotate away from brassica crops."
    },
    {
        id: "cauliflower-healthy",
        plant: "Cauliflower",
        name: "Cauliflower Healthy",
        latin: "No pathogen detected",
        category: "healthy",
        icon: "🌿",
        healthy: true,
        symptoms: [
            "Uniform, healthy leaf coloration",
            "No spots, holes, curling, or discoloration",
            "Normal, vigorous growth",
        ],
        treatment: [
            "Continue current watering schedule",
            "Maintain good air circulation",
            "Monitor weekly for early signs of stress",
        ],
        cause: "No obvious disease-related cause was detected. Good sunlight, watering and nutrition support healthy growth.",
        action: "Continue regular watering, provide appropriate sunlight, and monitor the leaf regularly for changes."
    },
    {
        id: "cauliflower-insect-hole",
        plant: "Cauliflower",
        name: "Cauliflower Insect Hole Damage",
        latin: "",
        category: "pest",
        icon: "🐛",
        healthy: false,
        symptoms: [
            "Irregular holes chewed through leaf tissue",
            "Ragged leaf edges and visible feeding trails",
            "Caterpillars or beetles may be visible on inspection",
        ],
        treatment: [
            "Inspect plants regularly and hand-pick visible pests",
            "Use row covers to physically exclude insects",
            "Apply an appropriate insecticide or biological control",
            "Encourage natural predators in the garden",
        ],
        cause: "Caused by chewing insects such as caterpillars or beetles feeding directly on the leaf tissue.",
        action: "Hand-pick visible pests, use row covers, and apply an appropriate insecticide if needed."
    },
    {
        id: "cabbage-black-rot",
        plant: "Cabbage",
        name: "Cabbage Black Rot",
        latin: "Xanthomonas campestris",
        category: "bacterial",
        icon: "🦠",
        healthy: false,
        symptoms: [
            "Yellow V-shaped lesions from the leaf margin inward",
            "Blackened leaf veins",
            "Wilting and stunted heads",
        ],
        treatment: [
            "Use certified disease-free seed and transplants",
            "Rotate crops away from brassicas for 2–3 years",
            "Avoid overhead irrigation",
            "Remove and destroy infected debris",
        ],
        cause: "Caused by the bacterium Xanthomonas campestris, spread by splashing water and contaminated seed.",
        action: "Use disease-free seed, rotate crops, and avoid overhead irrigation."
    },
    {
        id: "cabbage-healthy",
        plant: "Cabbage",
        name: "Cabbage Healthy",
        latin: "No pathogen detected",
        category: "healthy",
        icon: "🌿",
        healthy: true,
        symptoms: [
            "Uniform, healthy leaf coloration",
            "No spots, holes, curling, or discoloration",
            "Normal, vigorous growth",
        ],
        treatment: [
            "Continue current watering schedule",
            "Maintain good air circulation",
            "Monitor weekly for early signs of stress",
        ],
        cause: "No obvious disease-related cause was detected. Good sunlight, watering and nutrition support healthy growth.",
        action: "Continue regular watering, provide appropriate sunlight, and monitor the leaf regularly for changes."
    },
    {
        id: "cabbage-alternaria-spot",
        plant: "Cabbage",
        name: "Cabbage Alternaria Leaf Spot",
        latin: "",
        category: "fungal",
        icon: "🍂",
        healthy: false,
        symptoms: [
            "Dark concentric-ringed spots on older leaves",
            "Yellow halo surrounding each lesion",
            "Spots may merge, causing leaf drop",
        ],
        treatment: [
            "Remove infected leaves and debris promptly",
            "Apply fungicide on a regular schedule",
            "Improve airflow with wider plant spacing",
            "Rotate crops with non-brassica plants",
        ],
        cause: "Caused by Alternaria fungi, favored by warm, humid conditions and overhead watering.",
        action: "Remove infected leaves, apply fungicide, and improve airflow between plants."
    },
    {
        id: "cashew-leaf-miner",
        plant: "Cashew",
        name: "Cashew Leaf Miner",
        latin: "",
        category: "pest",
        icon: "🐛",
        healthy: false,
        symptoms: [
            "Winding, pale tunnels visible within leaf tissue",
            "Blistered or curled young leaves",
            "Reduced leaf area and vigor in heavy infestations",
        ],
        treatment: [
            "Prune and destroy heavily mined leaves",
            "Encourage natural predators and parasitic wasps",
            "Apply an appropriate insecticide during flush growth",
            "Monitor new flushes closely for early signs",
        ],
        cause: "Caused by leaf miner larvae tunneling through leaf tissue as they feed.",
        action: "Prune affected leaves, encourage natural predators, and treat new flushes during active infestation."
    },
    {
        id: "cashew-red-rust",
        plant: "Cashew",
        name: "Cashew Red Rust",
        latin: "",
        category: "rust",
        icon: "🍂",
        healthy: false,
        symptoms: [
            "Rusty orange-red powdery patches on leaves",
            "Premature leaf yellowing and drop",
            "Reduced vigor on heavily affected branches",
        ],
        treatment: [
            "Apply a copper-based or systemic fungicide",
            "Prune to improve air circulation",
            "Remove and destroy heavily infected leaves",
            "Avoid excess nitrogen fertilization",
        ],
        cause: "Caused by an algal pathogen (Cephaleuros virescens), favored by humid, poorly ventilated canopies.",
        action: "Apply fungicide, prune for airflow, and remove heavily infected leaves."
    },
    {
        id: "cassava-brown-spot",
        plant: "Cassava",
        name: "Cassava Brown Leaf Spot",
        latin: "",
        category: "fungal",
        icon: "🍂",
        healthy: false,
        symptoms: [
            "Circular brown spots with defined margins",
            "Yellow halo around older lesions",
            "Premature leaf drop on lower leaves",
        ],
        treatment: [
            "Remove and destroy fallen infected leaves",
            "Apply fungicide if infection pressure is high",
            "Practice crop rotation",
            "Space plants for good airflow",
        ],
        cause: "Caused by fungal leaf spot pathogens, favored by warm, humid conditions.",
        action: "Remove infected leaves, improve spacing for airflow, and rotate crops."
    },
    {
        id: "cassava-mosaic",
        plant: "Cassava",
        name: "Cassava Mosaic Disease",
        latin: "",
        category: "viral",
        icon: "🧬",
        healthy: false,
        symptoms: [
            "Mottled pale green and dark green patches",
            "Distorted, misshapen leaflets",
            "Stunted plant growth and reduced yield",
        ],
        treatment: [
            "Remove and destroy infected plants promptly",
            "Use certified virus-free planting material",
            "Control whiteflies, the main vector",
            "Plant resistant varieties where available",
        ],
        cause: "A viral disease transmitted by whiteflies and through infected cuttings.",
        action: "Use virus-free planting material and control whitefly populations, the main vector."
    },
    {
        id: "cherry-powdery-mildew",
        plant: "Cherry",
        name: "Cherry Powdery Mildew",
        latin: "Podosphaera clandestina",
        category: "mildew",
        icon: "🍃",
        healthy: false,
        symptoms: [
            "White powdery patches on leaves and shoots",
            "Curled or distorted young leaves",
            "Reduced fruit quality in severe cases",
        ],
        treatment: [
            "Apply a sulfur or systemic fungicide",
            "Prune to improve air circulation",
            "Avoid excess nitrogen fertilization",
            "Remove and destroy infected shoots",
        ],
        cause: "Caused by the fungus Podosphaera clandestina, favored by warm days and cool, humid nights.",
        action: "Apply fungicide, prune for airflow, and avoid excess nitrogen fertilization."
    },
    {
        id: "cherry-healthy",
        plant: "Cherry",
        name: "Cherry Healthy",
        latin: "No pathogen detected",
        category: "healthy",
        icon: "🌿",
        healthy: true,
        symptoms: [
            "Uniform, healthy leaf coloration",
            "No spots, holes, curling, or discoloration",
            "Normal, vigorous growth",
        ],
        treatment: [
            "Continue current watering schedule",
            "Maintain good air circulation",
            "Monitor weekly for early signs of stress",
        ],
        cause: "No obvious disease-related cause was detected. Good sunlight, watering and nutrition support healthy growth.",
        action: "Continue regular watering, provide appropriate sunlight, and monitor the leaf regularly for changes."
    },
    {
        id: "chili-healthy",
        plant: "Chili",
        name: "Chili Healthy Leaf",
        latin: "No pathogen detected",
        category: "healthy",
        icon: "🌿",
        healthy: true,
        symptoms: [
            "Uniform, healthy leaf coloration",
            "No spots, holes, curling, or discoloration",
            "Normal, vigorous growth",
        ],
        treatment: [
            "Continue current watering schedule",
            "Maintain good air circulation",
            "Monitor weekly for early signs of stress",
        ],
        cause: "No obvious disease-related cause was detected. Good sunlight, watering and nutrition support healthy growth.",
        action: "Continue regular watering, provide appropriate sunlight, and monitor the leaf regularly for changes."
    },
    {
        id: "chilli-nutrition-deficiency",
        plant: "Chilli",
        name: "Chilli Nutrition Deficiency",
        latin: "",
        category: "deficiency",
        icon: "🧪",
        healthy: false,
        symptoms: [
            "Yellowing between leaf veins or overall pale foliage",
            "Stunted growth and smaller leaves",
            "Poor flowering or fruit set",
        ],
        treatment: [
            "Test soil to identify the specific deficiency",
            "Apply a balanced fertilizer suited to the result",
            "Correct soil pH if it's limiting nutrient uptake",
            "Water consistently to support nutrient absorption",
        ],
        cause: "Caused by a lack of one or more essential nutrients, often nitrogen, magnesium, or micronutrients.",
        action: "Test the soil, apply a balanced fertilizer, and correct pH if needed."
    },
    {
        id: "chilli-white-spot",
        plant: "Chilli",
        name: "Chilli White Spot",
        latin: "",
        category: "fungal",
        icon: "🍂",
        healthy: false,
        symptoms: [
            "Small circular white-to-tan spots on leaves",
            "Spots may have a darker border",
            "Premature yellowing and leaf drop in heavy cases",
        ],
        treatment: [
            "Remove and destroy infected leaves",
            "Apply fungicide on a regular schedule",
            "Avoid overhead watering",
            "Improve spacing for better airflow",
        ],
        cause: "Caused by a fungal leaf spot pathogen, favored by warm, humid conditions.",
        action: "Remove infected leaves, apply fungicide, and avoid wetting the foliage when watering."
    },
    {
        id: "citrus-black-spot",
        plant: "Citrus",
        name: "Citrus Black Spot",
        latin: "Phyllosticta citricarpa",
        category: "fungal",
        icon: "🍂",
        healthy: false,
        symptoms: [
            "Dark spots with grey centers on fruit and leaves",
            "Freckle-like lesions that enlarge over time",
            "Premature fruit drop in severe cases",
        ],
        treatment: [
            "Apply fungicide during the growing season",
            "Remove and destroy fallen leaves and fruit",
            "Prune to improve airflow",
            "Avoid moving infected plant material between orchards",
        ],
        cause: "Caused by the fungus Phyllosticta citricarpa, spread by spores from infected fallen leaves.",
        action: "Apply fungicide during the season and remove fallen leaves and fruit promptly."
    },
    {
        id: "citrus-healthy",
        plant: "Citrus",
        name: "Citrus Healthy",
        latin: "No pathogen detected",
        category: "healthy",
        icon: "🌿",
        healthy: true,
        symptoms: [
            "Uniform, healthy leaf coloration",
            "No spots, holes, curling, or discoloration",
            "Normal, vigorous growth",
        ],
        treatment: [
            "Continue current watering schedule",
            "Maintain good air circulation",
            "Monitor weekly for early signs of stress",
        ],
        cause: "No obvious disease-related cause was detected. Good sunlight, watering and nutrition support healthy growth.",
        action: "Continue regular watering, provide appropriate sunlight, and monitor the leaf regularly for changes."
    },
    {
        id: "citrus-canker",
        plant: "Citrus",
        name: "Citrus Canker",
        latin: "Xanthomonas citri",
        category: "bacterial",
        icon: "🦠",
        healthy: false,
        symptoms: [
            "Raised, corky brown lesions with a yellow halo",
            "Lesions on leaves, stems, and fruit",
            "Leaf drop and dieback in severe infections",
        ],
        treatment: [
            "Remove and destroy infected plant material",
            "Apply copper-based bactericide sprays",
            "Disinfect tools between plants",
            "Avoid overhead irrigation and working with wet foliage",
        ],
        cause: "Caused by the bacterium Xanthomonas citri, spread by wind-driven rain and contaminated tools.",
        action: "Remove infected material, apply copper-based sprays, and disinfect tools between plants."
    },
    {
        id: "corn-cercospora-gray-leaf-spot",
        plant: "Corn (Maize)",
        name: "Corn (Maize) Cercospora / Gray Leaf Spot",
        latin: "",
        category: "fungal",
        icon: "🍂",
        healthy: false,
        symptoms: [
            "Spots or lesions appearing on corn (maize) leaves",
            "Symptoms often starting on older or lower leaves",
            "Leaves may yellow, curl, or drop in heavy infections",
        ],
        treatment: [
            "Remove and destroy infected leaves",
            "Apply an appropriate fungicide on a regular schedule",
            "Improve airflow with wider plant spacing",
            "Avoid overhead watering",
        ],
        cause: "A fungal disease affecting Corn (Maize), favored by humid conditions and poor air circulation.",
        action: "Remove infected leaves, apply fungicide, and improve airflow around the plant."
    },
    {
        id: "corn-common-rust",
        plant: "Corn (Maize)",
        name: "Corn (Maize) Common Rust",
        latin: "",
        category: "rust",
        icon: "🍂",
        healthy: false,
        symptoms: [
            "Rust-colored pustules appearing on corn (maize) leaves",
            "Symptoms often starting on older or lower leaves",
            "Leaves may yellow, curl, or drop in heavy infections",
        ],
        treatment: [
            "Remove and destroy infected leaves",
            "Apply an appropriate fungicide on a regular schedule",
            "Improve airflow with wider plant spacing",
            "Avoid overhead watering",
        ],
        cause: "A fungal disease affecting Corn (Maize), favored by humid conditions and poor air circulation.",
        action: "Remove infected leaves, apply fungicide, and improve airflow around the plant."
    },
    {
        id: "corn-northern-leaf-blight",
        plant: "Corn (Maize)",
        name: "Corn (Maize) Northern Leaf Blight",
        latin: "",
        category: "fungal",
        icon: "🍂",
        healthy: false,
        symptoms: [
            "Spots or lesions appearing on corn (maize) leaves",
            "Symptoms often starting on older or lower leaves",
            "Leaves may yellow, curl, or drop in heavy infections",
        ],
        treatment: [
            "Remove and destroy infected leaves",
            "Apply an appropriate fungicide on a regular schedule",
            "Improve airflow with wider plant spacing",
            "Avoid overhead watering",
        ],
        cause: "A fungal disease affecting Corn (Maize), favored by humid conditions and poor air circulation.",
        action: "Remove infected leaves, apply fungicide, and improve airflow around the plant."
    },
    {
        id: "corn-healthy",
        plant: "Corn (Maize)",
        name: "Corn (Maize) Healthy",
        latin: "No pathogen detected",
        category: "healthy",
        icon: "🌿",
        healthy: true,
        symptoms: [
            "Uniform, healthy leaf coloration",
            "No spots, holes, curling, or discoloration",
            "Normal, vigorous growth",
        ],
        treatment: [
            "Continue current watering schedule",
            "Maintain good air circulation",
            "Monitor weekly for early signs of stress",
        ],
        cause: "No obvious disease-related cause was detected. Good sunlight, watering and nutrition support healthy growth.",
        action: "Continue regular watering, provide appropriate sunlight, and monitor the leaf regularly for changes."
    },
    {
        id: "corn-maize-streak-virus",
        plant: "Corn (Maize)",
        name: "Corn (Maize) Maize Streak Virus",
        latin: "",
        category: "viral",
        icon: "🧬",
        healthy: false,
        symptoms: [
            "Mottled or mosaic-patterned leaf discoloration",
            "Distorted, curled, or narrow leaflets",
            "Stunted growth and reduced yield",
        ],
        treatment: [
            "Remove and destroy infected plants promptly",
            "Control the insect vector responsible for spread",
            "Use certified virus-free seed or planting material",
            "Disinfect tools between plants",
        ],
        cause: "A viral disease affecting Corn (Maize), typically spread by insect vectors or infected planting material.",
        action: "Remove infected plants and control the insect vector responsible for spreading it."
    },
    {
        id: "cotton-bacterial-blight",
        plant: "Cotton",
        name: "Cotton Bacterial Blight",
        latin: "",
        category: "bacterial",
        icon: "🦠",
        healthy: false,
        symptoms: [
            "Water-soaked or dark lesions on cotton leaves",
            "Lesions may develop a yellow halo",
            "Leaves can yellow and drop early in heavy infections",
        ],
        treatment: [
            "Remove and destroy infected leaves",
            "Avoid overhead watering",
            "Apply a copper-based bactericide",
            "Disinfect tools between plants",
        ],
        cause: "A bacterial infection affecting Cotton, typically spread by splashing water and contaminated tools or seed.",
        action: "Remove infected leaves, avoid overhead watering, and apply a copper-based bactericide."
    },
    {
        id: "cotton-curl-virus",
        plant: "Cotton",
        name: "Cotton Leaf Curl Virus",
        latin: "",
        category: "viral",
        icon: "🧬",
        healthy: false,
        symptoms: [
            "Mottled or mosaic-patterned leaf discoloration",
            "Distorted, curled, or narrow leaflets",
            "Stunted growth and reduced yield",
        ],
        treatment: [
            "Remove and destroy infected plants promptly",
            "Control the insect vector responsible for spread",
            "Use certified virus-free seed or planting material",
            "Disinfect tools between plants",
        ],
        cause: "A viral disease affecting Cotton, typically spread by insect vectors or infected planting material.",
        action: "Remove infected plants and control the insect vector responsible for spreading it."
    },
    {
        id: "cotton-healthy",
        plant: "Cotton",
        name: "Cotton Healthy Leaf",
        latin: "No pathogen detected",
        category: "healthy",
        icon: "🌿",
        healthy: true,
        symptoms: [
            "Uniform, healthy leaf coloration",
            "No spots, holes, curling, or discoloration",
            "Normal, vigorous growth",
        ],
        treatment: [
            "Continue current watering schedule",
            "Maintain good air circulation",
            "Monitor weekly for early signs of stress",
        ],
        cause: "No obvious disease-related cause was detected. Good sunlight, watering and nutrition support healthy growth.",
        action: "Continue regular watering, provide appropriate sunlight, and monitor the leaf regularly for changes."
    },
    {
        id: "grape-black-rot",
        plant: "Grape",
        name: "Grape Black Rot",
        latin: "",
        category: "fungal",
        icon: "🍂",
        healthy: false,
        symptoms: [
            "Spots or lesions appearing on grape leaves",
            "Symptoms often starting on older or lower leaves",
            "Leaves may yellow, curl, or drop in heavy infections",
        ],
        treatment: [
            "Remove and destroy infected leaves",
            "Apply an appropriate fungicide on a regular schedule",
            "Improve airflow with wider plant spacing",
            "Avoid overhead watering",
        ],
        cause: "A fungal disease affecting Grape, favored by humid conditions and poor air circulation.",
        action: "Remove infected leaves, apply fungicide, and improve airflow around the plant."
    },
    {
        id: "grape-esca",
        plant: "Grape",
        name: "Grape Esca (Black Measles)",
        latin: "",
        category: "fungal",
        icon: "🍂",
        healthy: false,
        symptoms: [
            "Spots or lesions appearing on grape leaves",
            "Symptoms often starting on older or lower leaves",
            "Leaves may yellow, curl, or drop in heavy infections",
        ],
        treatment: [
            "Remove and destroy infected leaves",
            "Apply an appropriate fungicide on a regular schedule",
            "Improve airflow with wider plant spacing",
            "Avoid overhead watering",
        ],
        cause: "A fungal disease affecting Grape, favored by humid conditions and poor air circulation.",
        action: "Remove infected leaves, apply fungicide, and improve airflow around the plant."
    },
    {
        id: "grape-leaf-blight",
        plant: "Grape",
        name: "Grape Leaf Blight (Isariopsis Leaf Spot)",
        latin: "",
        category: "fungal",
        icon: "🍂",
        healthy: false,
        symptoms: [
            "Spots or lesions appearing on grape leaves",
            "Symptoms often starting on older or lower leaves",
            "Leaves may yellow, curl, or drop in heavy infections",
        ],
        treatment: [
            "Remove and destroy infected leaves",
            "Apply an appropriate fungicide on a regular schedule",
            "Improve airflow with wider plant spacing",
            "Avoid overhead watering",
        ],
        cause: "A fungal disease affecting Grape, favored by humid conditions and poor air circulation.",
        action: "Remove infected leaves, apply fungicide, and improve airflow around the plant."
    },
    {
        id: "grape-healthy",
        plant: "Grape",
        name: "Grape Healthy",
        latin: "No pathogen detected",
        category: "healthy",
        icon: "🌿",
        healthy: true,
        symptoms: [
            "Uniform, healthy leaf coloration",
            "No spots, holes, curling, or discoloration",
            "Normal, vigorous growth",
        ],
        treatment: [
            "Continue current watering schedule",
            "Maintain good air circulation",
            "Monitor weekly for early signs of stress",
        ],
        cause: "No obvious disease-related cause was detected. Good sunlight, watering and nutrition support healthy growth.",
        action: "Continue regular watering, provide appropriate sunlight, and monitor the leaf regularly for changes."
    },
    {
        id: "groundnut-healthy",
        plant: "Groundnut",
        name: "Groundnut Healthy Leaf",
        latin: "No pathogen detected",
        category: "healthy",
        icon: "🌿",
        healthy: true,
        symptoms: [
            "Uniform, healthy leaf coloration",
            "No spots, holes, curling, or discoloration",
            "Normal, vigorous growth",
        ],
        treatment: [
            "Continue current watering schedule",
            "Maintain good air circulation",
            "Monitor weekly for early signs of stress",
        ],
        cause: "No obvious disease-related cause was detected. Good sunlight, watering and nutrition support healthy growth.",
        action: "Continue regular watering, provide appropriate sunlight, and monitor the leaf regularly for changes."
    },
    {
        id: "groundnut-late-leaf-spot",
        plant: "Groundnut",
        name: "Groundnut Late Leaf Spot",
        latin: "",
        category: "fungal",
        icon: "🍂",
        healthy: false,
        symptoms: [
            "Spots or lesions appearing on groundnut leaves",
            "Symptoms often starting on older or lower leaves",
            "Leaves may yellow, curl, or drop in heavy infections",
        ],
        treatment: [
            "Remove and destroy infected leaves",
            "Apply an appropriate fungicide on a regular schedule",
            "Improve airflow with wider plant spacing",
            "Avoid overhead watering",
        ],
        cause: "A fungal disease affecting Groundnut, favored by humid conditions and poor air circulation.",
        action: "Remove infected leaves, apply fungicide, and improve airflow around the plant."
    },
    {
        id: "groundnut-nutrition-deficiency",
        plant: "Groundnut",
        name: "Groundnut Nutrition Deficiency",
        latin: "",
        category: "deficiency",
        icon: "🧪",
        healthy: false,
        symptoms: [
            "Yellowing between leaf veins or pale overall foliage",
            "Stunted growth and smaller leaves",
            "Poor flowering or fruit development",
        ],
        treatment: [
            "Test soil to identify the specific deficiency",
            "Apply a balanced fertilizer suited to the result",
            "Correct soil pH if it's limiting nutrient uptake",
            "Water consistently to support nutrient absorption",
        ],
        cause: "Caused by a lack of one or more essential nutrients in the soil, rather than a pathogen.",
        action: "Test the soil, apply a balanced fertilizer, and correct pH if needed."
    },
    {
        id: "orange-huanglongbing",
        plant: "Orange",
        name: "Orange Huanglongbing (Citrus Greening)",
        latin: "Candidatus Liberibacter spp.",
        category: "bacterial",
        icon: "🦠",
        healthy: false,
        symptoms: [
            "Blotchy yellow mottling that doesn't match a leaf vein pattern",
            "Lopsided, bitter fruit that stays partly green",
            "Twig dieback and thinning canopy over time",
        ],
        treatment: [
            "Remove and destroy infected trees promptly",
            "Control Asian citrus psyllid, the disease vector",
            "Use certified disease-free nursery stock",
            "Monitor regularly for early symptoms",
        ],
        cause: "Also known as citrus greening, caused by bacteria spread by the Asian citrus psyllid, with no known cure.",
        action: "Remove infected trees promptly and control the psyllid vector to protect nearby trees."
    },
    {
        id: "papaya-bacterial-spot",
        plant: "Papaya",
        name: "Papaya Bacterial Spot",
        latin: "",
        category: "bacterial",
        icon: "🦠",
        healthy: false,
        symptoms: [
            "Small water-soaked spots on leaves and fruit",
            "Spots may develop a yellow halo",
            "Premature leaf and fruit drop in heavy infections",
        ],
        treatment: [
            "Remove and destroy infected plant parts",
            "Apply copper-based bactericide",
            "Avoid overhead irrigation",
            "Use disease-free seed and transplants",
        ],
        cause: "Caused by bacterial pathogens spread through water splash and contaminated tools or seed.",
        action: "Remove infected material, apply copper-based sprays, and avoid overhead watering."
    },
    {
        id: "papaya-healthy",
        plant: "Papaya",
        name: "Papaya Healthy",
        latin: "No pathogen detected",
        category: "healthy",
        icon: "🌿",
        healthy: true,
        symptoms: [
            "Uniform, healthy leaf coloration",
            "No spots, holes, curling, or discoloration",
            "Normal, vigorous growth",
        ],
        treatment: [
            "Continue current watering schedule",
            "Maintain good air circulation",
            "Monitor weekly for early signs of stress",
        ],
        cause: "No obvious disease-related cause was detected. Good sunlight, watering and nutrition support healthy growth.",
        action: "Continue regular watering, provide appropriate sunlight, and monitor the leaf regularly for changes."
    },
    {
        id: "papaya-ringspot",
        plant: "Papaya",
        name: "Papaya Ringspot Virus",
        latin: "",
        category: "viral",
        icon: "🧬",
        healthy: false,
        symptoms: [
            "Ring-shaped spots on fruit surface",
            "Mottled, distorted leaves with a mosaic pattern",
            "Stunted growth and reduced yield",
        ],
        treatment: [
            "Remove and destroy infected plants promptly",
            "Control aphids, the main vector",
            "Plant resistant or tolerant varieties",
            "Avoid planting near infected fields",
        ],
        cause: "A viral disease transmitted primarily by aphids feeding on the plant.",
        action: "Remove infected plants and control aphid populations to limit further spread."
    },
    {
        id: "peach-bacterial-spot",
        plant: "Peach",
        name: "Peach Bacterial Spot",
        latin: "Xanthomonas arboricola",
        category: "bacterial",
        icon: "🦠",
        healthy: false,
        symptoms: [
            "Small dark, angular spots on leaves",
            "Spots may fall out, leaving a 'shot-hole' look",
            "Sunken, cracked lesions on fruit",
        ],
        treatment: [
            "Apply copper-based bactericide before bud break",
            "Prune to improve airflow",
            "Avoid excess nitrogen fertilization",
            "Choose resistant varieties when replanting",
        ],
        cause: "Caused by the bacterium Xanthomonas arboricola, favored by wet, windy weather.",
        action: "Apply copper-based sprays before bud break and prune to improve airflow."
    },
    {
        id: "peach-healthy",
        plant: "Peach",
        name: "Peach Healthy",
        latin: "No pathogen detected",
        category: "healthy",
        icon: "🌿",
        healthy: true,
        symptoms: [
            "Uniform, healthy leaf coloration",
            "No spots, holes, curling, or discoloration",
            "Normal, vigorous growth",
        ],
        treatment: [
            "Continue current watering schedule",
            "Maintain good air circulation",
            "Monitor weekly for early signs of stress",
        ],
        cause: "No obvious disease-related cause was detected. Good sunlight, watering and nutrition support healthy growth.",
        action: "Continue regular watering, provide appropriate sunlight, and monitor the leaf regularly for changes."
    },
    {
        id: "pineapple-leaf-blight",
        plant: "Pineapple",
        name: "Pineapple Leaf Blight",
        latin: "",
        category: "fungal",
        icon: "🍂",
        healthy: false,
        symptoms: [
            "Yellow-to-brown streaking from the leaf tip inward",
            "Wilting and collapse of affected leaves",
            "Rotting at the leaf base in advanced cases",
        ],
        treatment: [
            "Improve field drainage to reduce excess moisture",
            "Remove and destroy severely affected plants",
            "Apply fungicide where infection pressure is high",
            "Avoid injuring leaves during handling",
        ],
        cause: "Caused by fungal pathogens favored by waterlogged soil and leaf wounds.",
        action: "Improve drainage, remove severely affected plants, and apply fungicide if needed."
    },
    {
        id: "pineapple-fusarium",
        plant: "Pineapple",
        name: "Pineapple Fusarium Wilt",
        latin: "Fusarium spp.",
        category: "fungal",
        icon: "🍂",
        healthy: false,
        symptoms: [
            "Wilting despite adequate soil moisture",
            "Internal browning of stem and fruit tissue",
            "Gum-like exudate at infection sites",
        ],
        treatment: [
            "Remove and destroy infected plants",
            "Avoid wounding plants during field work",
            "Use disease-free planting material",
            "Practice crop rotation with non-host crops",
        ],
        cause: "Caused by Fusarium fungi that enter through wounds, especially during flowering.",
        action: "Remove infected plants, avoid wounding, and use disease-free planting material."
    },
    {
        id: "pineapple-healthy",
        plant: "Pineapple",
        name: "Pineapple Healthy",
        latin: "No pathogen detected",
        category: "healthy",
        icon: "🌿",
        healthy: true,
        symptoms: [
            "Uniform, healthy leaf coloration",
            "No spots, holes, curling, or discoloration",
            "Normal, vigorous growth",
        ],
        treatment: [
            "Continue current watering schedule",
            "Maintain good air circulation",
            "Monitor weekly for early signs of stress",
        ],
        cause: "No obvious disease-related cause was detected. Good sunlight, watering and nutrition support healthy growth.",
        action: "Continue regular watering, provide appropriate sunlight, and monitor the leaf regularly for changes."
    },
    {
        id: "pineapple-mealybug-wilt",
        plant: "Pineapple",
        name: "Pineapple Mealybug Wilt",
        latin: "",
        category: "pest",
        icon: "🐛",
        healthy: false,
        symptoms: [
            "Reddish leaf discoloration and wilting",
            "Visible mealybugs clustered at the leaf base",
            "Reduced fruit size and overall vigor",
        ],
        treatment: [
            "Control ants that protect mealybug colonies",
            "Apply insecticidal soap or an appropriate insecticide",
            "Remove heavily infested plants",
            "Use mealybug-free planting material",
        ],
        cause: "Associated with a virus complex transmitted by mealybugs, often protected by ants.",
        action: "Control the ants and mealybugs together, and use clean planting material."
    },
    {
        id: "raspberry-healthy",
        plant: "Raspberry",
        name: "Raspberry Healthy",
        latin: "No pathogen detected",
        category: "healthy",
        icon: "🌿",
        healthy: true,
        symptoms: [
            "Rich green, evenly colored leaves",
            "No spotting, wilting, or curling",
            "Vigorous, upright cane growth",
        ],
        treatment: [
            "Maintain consistent watering",
            "Prune canes to keep good airflow",
            "Continue balanced fertilization",
        ],
        cause: "No obvious disease-related cause was detected. Good sunlight, watering and nutrition support healthy growth.",
        action: "Continue regular watering, prune for airflow, and monitor for early signs of stress."
    },
    {
        id: "rice-brown-spot",
        plant: "Rice",
        name: "Rice Brown Spot",
        latin: "Bipolaris oryzae",
        category: "fungal",
        icon: "🍂",
        healthy: false,
        symptoms: [
            "Oval brown spots with a yellow halo",
            "Spots may merge, causing leaf blight",
            "Discolored, poorly filled grains",
        ],
        treatment: [
            "Use certified, disease-free seed",
            "Apply balanced fertilization, especially potassium",
            "Apply fungicide if infection pressure is high",
            "Avoid water stress during the season",
        ],
        cause: "Caused by the fungus Bipolaris oryzae, often worsened by nutrient-deficient soil.",
        action: "Use disease-free seed, balance fertilization, and apply fungicide if needed."
    },
    {
        id: "rice-healthy",
        plant: "Rice",
        name: "Rice Healthy",
        latin: "No pathogen detected",
        category: "healthy",
        icon: "🌿",
        healthy: true,
        symptoms: [
            "Uniform, healthy leaf coloration",
            "No spots, holes, curling, or discoloration",
            "Normal, vigorous growth",
        ],
        treatment: [
            "Continue current watering schedule",
            "Maintain good air circulation",
            "Monitor weekly for early signs of stress",
        ],
        cause: "No obvious disease-related cause was detected. Good sunlight, watering and nutrition support healthy growth.",
        action: "Continue regular watering, provide appropriate sunlight, and monitor the leaf regularly for changes."
    },
    {
        id: "rice-leaf-blast",
        plant: "Rice",
        name: "Rice Leaf Blast",
        latin: "Magnaporthe oryzae",
        category: "fungal",
        icon: "🍂",
        healthy: false,
        symptoms: [
            "Diamond-shaped lesions with grey centers",
            "Lesions with brown borders on leaves",
            "Node infection can cause stems to break",
        ],
        treatment: [
            "Use resistant rice varieties where available",
            "Avoid excess nitrogen fertilization",
            "Apply fungicide at early signs of infection",
            "Maintain proper field water management",
        ],
        cause: "Caused by the fungus Magnaporthe oryzae, favored by high humidity and excess nitrogen.",
        action: "Avoid excess nitrogen, maintain proper water levels, and apply fungicide early."
    },
    {
        id: "soyabean-caterpillar",
        plant: "Soyabean",
        name: "Soyabean Caterpillar Damage",
        latin: "",
        category: "pest",
        icon: "🐛",
        healthy: false,
        symptoms: [
            "Irregular holes chewed through leaves",
            "Skeletonized leaves in heavy infestations",
            "Visible caterpillars on close inspection",
        ],
        treatment: [
            "Monitor fields regularly during growing season",
            "Encourage natural predators and parasitoids",
            "Apply an appropriate insecticide if thresholds are exceeded",
            "Rotate crops to disrupt pest cycles",
        ],
        cause: "Caused by caterpillar larvae feeding directly on leaf tissue.",
        action: "Monitor regularly and apply an appropriate insecticide if infestation is heavy."
    },
    {
        id: "soyabean-diabrotica-speciosa",
        plant: "Soyabean",
        name: "Soyabean Diabrotica Speciosa (Beetle)",
        latin: "",
        category: "pest",
        icon: "🐛",
        healthy: false,
        symptoms: [
            "Small round holes scattered across leaves",
            "Damage to young seedlings and roots",
            "Reduced stand and vigor in heavy infestations",
        ],
        treatment: [
            "Rotate crops to disrupt the pest's life cycle",
            "Apply an appropriate insecticide if needed",
            "Monitor fields during early growth stages",
            "Encourage natural predators where possible",
        ],
        cause: "Caused by the beetle Diabrotica speciosa, which feeds on leaves and roots.",
        action: "Rotate crops, monitor early growth stages, and treat with insecticide if thresholds are exceeded."
    },
    {
        id: "soybean-healthy",
        plant: "Soybean",
        name: "Soybean Healthy",
        latin: "No pathogen detected",
        category: "healthy",
        icon: "🌿",
        healthy: true,
        symptoms: [
            "Uniform, healthy leaf coloration",
            "No spots, holes, curling, or discoloration",
            "Normal, vigorous growth",
        ],
        treatment: [
            "Continue current watering schedule",
            "Maintain good air circulation",
            "Monitor weekly for early signs of stress",
        ],
        cause: "No obvious disease-related cause was detected. Good sunlight, watering and nutrition support healthy growth.",
        action: "Continue regular watering, provide appropriate sunlight, and monitor the leaf regularly for changes."
    },
    {
        id: "squash-powdery-mildew",
        plant: "Squash",
        name: "Squash Powdery Mildew",
        latin: "",
        category: "mildew",
        icon: "🍃",
        healthy: false,
        symptoms: [
            "White powdery patches on leaves and stems",
            "Leaves may yellow and become brittle",
            "Reduced yield in severe infections",
        ],
        treatment: [
            "Apply a sulfur or potassium bicarbonate fungicide",
            "Space plants for good air circulation",
            "Water at the base rather than overhead",
            "Remove heavily infected leaves",
        ],
        cause: "Caused by fungal pathogens favored by warm days, high humidity, and poor airflow.",
        action: "Apply fungicide, improve spacing, and water at the base of the plant."
    },
    {
        id: "strawberry-leaf-scorch",
        plant: "Strawberry",
        name: "Strawberry Leaf Scorch",
        latin: "Diplocarpon earlianum",
        category: "fungal",
        icon: "🍂",
        healthy: false,
        symptoms: [
            "Small purple spots that merge into scorched patches",
            "Leaves may curl and appear burned",
            "Reduced vigor and fruit yield",
        ],
        treatment: [
            "Remove and destroy infected leaves after harvest",
            "Apply fungicide during active growth",
            "Improve airflow with wider plant spacing",
            "Avoid overhead irrigation",
        ],
        cause: "Caused by the fungus Diplocarpon earlianum, favored by wet foliage and crowded plantings.",
        action: "Remove infected leaves, apply fungicide, and avoid overhead watering."
    },
    {
        id: "strawberry-healthy",
        plant: "Strawberry",
        name: "Strawberry Healthy",
        latin: "No pathogen detected",
        category: "healthy",
        icon: "🌿",
        healthy: true,
        symptoms: [
            "Uniform, healthy leaf coloration",
            "No spots, holes, curling, or discoloration",
            "Normal, vigorous growth",
        ],
        treatment: [
            "Continue current watering schedule",
            "Maintain good air circulation",
            "Monitor weekly for early signs of stress",
        ],
        cause: "No obvious disease-related cause was detected. Good sunlight, watering and nutrition support healthy growth.",
        action: "Continue regular watering, provide appropriate sunlight, and monitor the leaf regularly for changes."
    },
    {
        id: "sugarcane-brown-spot",
        plant: "Sugarcane",
        name: "Sugarcane Brown Spot",
        latin: "",
        category: "fungal",
        icon: "🍂",
        healthy: false,
        symptoms: [
            "Small reddish-brown spots with yellow halos",
            "Spots may merge on heavily infected leaves",
            "Premature drying of lower leaves",
        ],
        treatment: [
            "Remove and destroy infected leaf debris",
            "Apply balanced fertilization",
            "Apply fungicide if infection pressure is high",
            "Use disease-free planting material",
        ],
        cause: "Caused by fungal pathogens favored by high humidity and nutrient-poor soil.",
        action: "Remove infected debris, balance fertilization, and apply fungicide if needed."
    },
    {
        id: "sugarcane-grassy-shoot",
        plant: "Sugarcane",
        name: "Sugarcane Grassy Shoot Disease",
        latin: "",
        category: "other",
        icon: "🍂",
        healthy: false,
        symptoms: [
            "Excessive thin, pale, grass-like shoots",
            "Stunted overall growth",
            "Little to no cane formation",
        ],
        treatment: [
            "Remove and destroy infected clumps promptly",
            "Use certified disease-free seed cane",
            "Control leafhoppers, a known vector",
            "Avoid propagating from symptomatic stock",
        ],
        cause: "A phytoplasma disease spread through infected seed cane and leafhopper vectors.",
        action: "Remove infected clumps and use certified disease-free seed cane for planting."
    },
    {
        id: "sugarcane-healthy",
        plant: "Sugarcane",
        name: "Sugarcane Healthy Leaves",
        latin: "No pathogen detected",
        category: "healthy",
        icon: "🌿",
        healthy: true,
        symptoms: [
            "Uniform, healthy leaf coloration",
            "No spots, holes, curling, or discoloration",
            "Normal, vigorous growth",
        ],
        treatment: [
            "Continue current watering schedule",
            "Maintain good air circulation",
            "Monitor weekly for early signs of stress",
        ],
        cause: "No obvious disease-related cause was detected. Good sunlight, watering and nutrition support healthy growth.",
        action: "Continue regular watering, provide appropriate sunlight, and monitor the leaf regularly for changes."
    },
    {
        id: "wheat-brown-rust",
        plant: "Wheat",
        name: "Wheat Brown Rust",
        latin: "Puccinia triticina",
        category: "rust",
        icon: "🍂",
        healthy: false,
        symptoms: [
            "Small orange-brown pustules on leaves",
            "Pustules arranged in scattered patterns",
            "Reduced grain fill in heavy infections",
        ],
        treatment: [
            "Apply fungicide at early signs of infection",
            "Plant rust-resistant wheat varieties",
            "Avoid excess nitrogen fertilization",
            "Monitor fields regularly during the growing season",
        ],
        cause: "Caused by the fungus Puccinia triticina, spreading rapidly in humid conditions.",
        action: "Apply fungicide early, plant resistant varieties, and monitor fields closely."
    },
    {
        id: "wheat-healthy",
        plant: "Wheat",
        name: "Wheat Healthy",
        latin: "No pathogen detected",
        category: "healthy",
        icon: "🌿",
        healthy: true,
        symptoms: [
            "Uniform, healthy leaf coloration",
            "No spots, holes, curling, or discoloration",
            "Normal, vigorous growth",
        ],
        treatment: [
            "Continue current watering schedule",
            "Maintain good air circulation",
            "Monitor weekly for early signs of stress",
        ],
        cause: "No obvious disease-related cause was detected. Good sunlight, watering and nutrition support healthy growth.",
        action: "Continue regular watering, provide appropriate sunlight, and monitor the leaf regularly for changes."
    },
    {
        id: "wheat-yellow-rust",
        plant: "Wheat",
        name: "Wheat Yellow Rust",
        latin: "Puccinia striiformis",
        category: "rust",
        icon: "🍂",
        healthy: false,
        symptoms: [
            "Bright yellow pustules in stripes along leaves",
            "Stripes run parallel to leaf veins",
            "Stunted growth and reduced grain fill",
        ],
        treatment: [
            "Apply fungicide at early signs of infection",
            "Plant rust-resistant wheat varieties",
            "Monitor fields during cool, wet weather",
            "Avoid excess nitrogen fertilization",
        ],
        cause: "Caused by the fungus Puccinia striiformis, favored by cool, moist conditions.",
        action: "Apply fungicide early and plant rust-resistant varieties where possible."
    },
    {
        id: "avocado-healthy",
        plant: "Avocado",
        name: "Avocado Healthy",
        latin: "No pathogen detected",
        category: "healthy",
        icon: "🌿",
        healthy: true,
        symptoms: [
            "Uniform, healthy leaf coloration",
            "No spots, holes, curling, or discoloration",
            "Normal, vigorous growth",
        ],
        treatment: [
            "Continue current watering schedule",
            "Maintain good air circulation",
            "Monitor weekly for early signs of stress",
        ],
        cause: "No obvious disease-related cause was detected. Good sunlight, watering and nutrition support healthy growth.",
        action: "Continue regular watering, provide appropriate sunlight, and monitor the leaf regularly for changes."
    },
    {
        id: "avocado-anthracnose",
        plant: "Avocado",
        name: "Avocado Anthracnose",
        latin: "Colletotrichum gloeosporioides",
        category: "fungal",
        icon: "🍂",
        healthy: false,
        symptoms: [
            "Dark sunken spots on leaves and fruit",
            "Spots enlarge and merge as fruit ripens",
            "Premature fruit drop in severe cases",
        ],
        treatment: [
            "Prune to improve air circulation",
            "Apply copper-based fungicide",
            "Remove and destroy infected plant debris",
            "Harvest fruit promptly to limit ripening on the tree",
        ],
        cause: "Caused by the fungus Colletotrichum gloeosporioides, favored by warm, humid conditions.",
        action: "Prune for airflow, apply copper-based fungicide, and remove infected debris."
    },
    {
        id: "banana-healthy",
        plant: "Banana",
        name: "Banana Healthy",
        latin: "No pathogen detected",
        category: "healthy",
        icon: "🌿",
        healthy: true,
        symptoms: [
            "Uniform, healthy leaf coloration",
            "No spots, holes, curling, or discoloration",
            "Normal, vigorous growth",
        ],
        treatment: [
            "Continue current watering schedule",
            "Maintain good air circulation",
            "Monitor weekly for early signs of stress",
        ],
        cause: "No obvious disease-related cause was detected. Good sunlight, watering and nutrition support healthy growth.",
        action: "Continue regular watering, provide appropriate sunlight, and monitor the leaf regularly for changes."
    },
    {
        id: "banana-cordana",
        plant: "Banana",
        name: "Banana Cordana Leaf Spot",
        latin: "",
        category: "fungal",
        icon: "🍂",
        healthy: false,
        symptoms: [
            "Oval brown lesions with a yellow halo",
            "Lesions may merge into larger blighted areas",
            "Reduced leaf area and vigor",
        ],
        treatment: [
            "Remove and destroy heavily infected leaves",
            "Apply fungicide during active growth periods",
            "Improve field drainage and spacing",
            "Avoid excess overhead irrigation",
        ],
        cause: "Caused by the fungus Cordana musae, favored by high humidity and dense plantings.",
        action: "Remove infected leaves, apply fungicide, and improve spacing for airflow."
    },
    {
        id: "banana-pestalotiopsis",
        plant: "Banana",
        name: "Banana Pestalotiopsis Leaf Spot",
        latin: "",
        category: "fungal",
        icon: "🍂",
        healthy: false,
        symptoms: [
            "Grey-brown spots with dark borders",
            "Spots often starting at the leaf tip or edge",
            "Premature drying of affected leaf tissue",
        ],
        treatment: [
            "Remove and destroy infected leaves",
            "Apply fungicide if infection is widespread",
            "Avoid leaf wounds during field work",
            "Maintain balanced fertilization",
        ],
        cause: "Caused by Pestalotiopsis fungi, often entering through wounded or stressed leaf tissue.",
        action: "Remove infected leaves, avoid wounding plants, and apply fungicide if needed."
    },
    {
        id: "banana-sigatoka",
        plant: "Banana",
        name: "Banana Sigatoka Leaf Spot",
        latin: "Mycosphaerella spp.",
        category: "fungal",
        icon: "🍂",
        healthy: false,
        symptoms: [
            "Pale yellow streaks that darken to brown-black",
            "Streaks run parallel to leaf veins",
            "Premature leaf death reducing fruit yield",
        ],
        treatment: [
            "Apply fungicide on a regular rotation",
            "Remove and destroy heavily infected leaves",
            "Improve field drainage and spacing",
            "Plant resistant varieties where available",
        ],
        cause: "Caused by Mycosphaerella fungi, spreading rapidly in warm, humid, and wet conditions.",
        action: "Apply fungicide on a rotation schedule and remove heavily infected leaves promptly."
    },
    {
        id: "coconut-healthy",
        plant: "Coconut",
        name: "Coconut Healthy",
        latin: "No pathogen detected",
        category: "healthy",
        icon: "🌿",
        healthy: true,
        symptoms: [
            "Uniform, healthy leaf coloration",
            "No spots, holes, curling, or discoloration",
            "Normal, vigorous growth",
        ],
        treatment: [
            "Continue current watering schedule",
            "Maintain good air circulation",
            "Monitor weekly for early signs of stress",
        ],
        cause: "No obvious disease-related cause was detected. Good sunlight, watering and nutrition support healthy growth.",
        action: "Continue regular watering, provide appropriate sunlight, and monitor the leaf regularly for changes."
    },
    {
        id: "coconut-leaf-spot",
        plant: "Coconut",
        name: "Coconut Leaf Spot",
        latin: "",
        category: "fungal",
        icon: "🍂",
        healthy: false,
        symptoms: [
            "Small brown-to-grey spots with darker margins",
            "Spots may merge into larger blighted patches",
            "Premature drying of leaflet tips",
        ],
        treatment: [
            "Remove and destroy infected fronds",
            "Apply fungicide if infection is widespread",
            "Maintain balanced fertilization",
            "Improve spacing and airflow around palms",
        ],
        cause: "Caused by fungal leaf spot pathogens, favored by high humidity and dense planting.",
        action: "Remove infected fronds, apply fungicide if needed, and maintain balanced fertilization."
    },
    {
        id: "coconut-pest-damage",
        plant: "Coconut",
        name: "Coconut Pest Damage",
        latin: "",
        category: "pest",
        icon: "🐛",
        healthy: false,
        symptoms: [
            "Chewed or ragged leaflet edges",
            "V-shaped cuts or holes across fronds",
            "Visible pests or frass on close inspection",
        ],
        treatment: [
            "Inspect palms regularly for early signs",
            "Apply an appropriate insecticide if needed",
            "Remove and destroy heavily damaged fronds",
            "Encourage natural predators where possible",
        ],
        cause: "Caused by chewing or boring insect pests feeding on the palm fronds.",
        action: "Inspect regularly, remove heavily damaged fronds, and treat with insecticide if needed."
    },
    {
        id: "coconut-yellowing",
        plant: "Coconut",
        name: "Coconut Yellowing Disease",
        latin: "",
        category: "other",
        icon: "🍂",
        healthy: false,
        symptoms: [
            "Yellowing starting at the oldest fronds",
            "Progressive yellowing moving up the crown",
            "Reduced nut set and eventual crown decline",
        ],
        treatment: [
            "Remove and destroy severely affected palms",
            "Control leafhopper/planthopper vectors where relevant",
            "Use certified disease-free planting material",
            "Monitor nearby healthy palms closely",
        ],
        cause: "Often associated with a phytoplasma disease spread by insect vectors between palms.",
        action: "Remove severely affected palms and control known insect vectors to limit spread."
    },
    {
        id: "healthy-cashew",
        plant: "Cashew",
        name: "Cashew Healthy",
        latin: "No pathogen detected",
        category: "healthy",
        icon: "🌿",
        healthy: true,
        symptoms: [
            "Uniform, healthy leaf coloration",
            "No spots, holes, curling, or discoloration",
            "Normal, vigorous growth",
        ],
        treatment: [
            "Continue current watering schedule",
            "Maintain good air circulation",
            "Monitor weekly for early signs of stress",
        ],
        cause: "No obvious disease-related cause was detected. Good sunlight, watering and nutrition support healthy growth.",
        action: "Continue regular watering, provide appropriate sunlight, and monitor the leaf regularly for changes."
    },
    {
        id: "healthy-cassava",
        plant: "Cassava",
        name: "Cassava Healthy",
        latin: "No pathogen detected",
        category: "healthy",
        icon: "🌿",
        healthy: true,
        symptoms: [
            "Uniform, healthy leaf coloration",
            "No spots, holes, curling, or discoloration",
            "Normal, vigorous growth",
        ],
        treatment: [
            "Continue current watering schedule",
            "Maintain good air circulation",
            "Monitor weekly for early signs of stress",
        ],
        cause: "No obvious disease-related cause was detected. Good sunlight, watering and nutrition support healthy growth.",
        action: "Continue regular watering, provide appropriate sunlight, and monitor the leaf regularly for changes."
    },
    {
        id: "mango-cutting-weevil",
        plant: "Mango",
        name: "Mango Cutting Weevil",
        latin: "",
        category: "pest",
        icon: "🐛",
        healthy: false,
        symptoms: [
            "Girdled or severed young shoots and petioles",
            "Wilting leaves still attached to cut stems",
            "Small exit holes on fallen shoots",
        ],
        treatment: [
            "Collect and destroy fallen infested shoots",
            "Apply an appropriate insecticide during peak activity",
            "Prune and destroy heavily infested branches",
            "Monitor new flush growth closely",
        ],
        cause: "Caused by weevil larvae that girdle young shoots and petioles as they develop.",
        action: "Collect and destroy fallen shoots, and treat new flush growth during peak activity."
    },
    {
        id: "mango-die-back",
        plant: "Mango",
        name: "Mango Die Back",
        latin: "",
        category: "fungal",
        icon: "🍂",
        healthy: false,
        symptoms: [
            "Browning and drying starting from twig tips",
            "Progressive dieback moving toward the trunk",
            "Gum exudation at the margin of dead tissue",
        ],
        treatment: [
            "Prune out and destroy dead or dying branches",
            "Apply fungicide to cut surfaces after pruning",
            "Avoid wounding trees during field work",
            "Maintain tree vigor with balanced fertilization",
        ],
        cause: "Caused by fungal pathogens entering through wounds or stressed twig tissue.",
        action: "Prune out dead branches, treat cut surfaces, and maintain overall tree vigor."
    },
    {
        id: "mango-gall-midge",
        plant: "Mango",
        name: "Mango Gall Midge",
        latin: "",
        category: "pest",
        icon: "🐛",
        healthy: false,
        symptoms: [
            "Small raised galls on leaves or shoots",
            "Distorted leaf growth around gall sites",
            "Premature leaf drop in heavy infestations",
        ],
        treatment: [
            "Prune and destroy heavily galled leaves",
            "Apply an appropriate insecticide during flowering flush",
            "Encourage natural predators and parasitoids",
            "Monitor new flush growth closely",
        ],
        cause: "Caused by midge larvae that trigger gall formation while feeding inside leaf tissue.",
        action: "Prune galled leaves, treat during flush growth, and encourage natural predators."
    },
    {
        id: "mango-powdery-mildew",
        plant: "Mango",
        name: "Mango Powdery Mildew",
        latin: "",
        category: "mildew",
        icon: "🍃",
        healthy: false,
        symptoms: [
            "White powdery coating on leaves and flowers",
            "Distorted or dropped flower panicles",
            "Reduced fruit set in heavy infections",
        ],
        treatment: [
            "Apply a sulfur-based fungicide at flowering",
            "Prune to improve air circulation",
            "Avoid excess nitrogen fertilization",
            "Remove heavily infected panicles",
        ],
        cause: "Caused by fungal pathogens favored by dry days and cool, humid nights during flowering.",
        action: "Apply fungicide at flowering and prune to improve airflow."
    },
    {
        id: "mango-sooty-mould",
        plant: "Mango",
        name: "Mango Sooty Mould",
        latin: "",
        category: "fungal",
        icon: "🍂",
        healthy: false,
        symptoms: [
            "Black powdery coating on leaf surfaces",
            "Sticky honeydew residue beneath the mould",
            "Reduced photosynthesis on heavily coated leaves",
        ],
        treatment: [
            "Control the sap-sucking insects producing honeydew",
            "Wash affected leaves with a mild soap solution",
            "Prune to improve airflow and light penetration",
            "Monitor regularly for the insects causing it",
        ],
        cause: "A fungus that grows on honeydew excreted by sap-sucking insects like aphids or scale.",
        action: "Control the underlying sap-sucking insects, since the mould itself is only a symptom."
    },
    {
        id: "mango-anthracnose",
        plant: "Mango",
        name: "Mango Anthracnose",
        latin: "Colletotrichum gloeosporioides",
        category: "fungal",
        icon: "🍂",
        healthy: false,
        symptoms: [
            "Dark, sunken spots on leaves, flowers, and fruit",
            "Spots enlarge and merge in humid weather",
            "Blackened flower panicles and fruit drop",
        ],
        treatment: [
            "Apply fungicide before and during flowering",
            "Prune to improve air circulation",
            "Remove and destroy infected plant debris",
            "Harvest fruit promptly to avoid ripening on the tree",
        ],
        cause: "Caused by the fungus Colletotrichum gloeosporioides, spreading rapidly in warm, wet weather.",
        action: "Apply fungicide around flowering and remove infected debris promptly."
    },
    {
        id: "mango-bacterial-canker",
        plant: "Mango",
        name: "Mango Bacterial Canker",
        latin: "Xanthomonas citri pv. mangiferaeindicae",
        category: "bacterial",
        icon: "🦠",
        healthy: false,
        symptoms: [
            "Water-soaked lesions that turn dark and cracked",
            "Raised, corky cankers on stems and fruit",
            "Gum exudation from cracked lesions",
        ],
        treatment: [
            "Prune and destroy infected branches",
            "Apply copper-based bactericide sprays",
            "Disinfect pruning tools between cuts",
            "Avoid overhead irrigation and working with wet foliage",
        ],
        cause: "Caused by Xanthomonas bacteria, spread by wind-driven rain and contaminated tools.",
        action: "Prune infected branches, apply copper-based sprays, and disinfect tools between cuts."
    },
    {
        id: "mango-healthy",
        plant: "Mango",
        name: "Mango Healthy",
        latin: "No pathogen detected",
        category: "healthy",
        icon: "🌿",
        healthy: true,
        symptoms: [
            "Uniform, healthy leaf coloration",
            "No spots, holes, curling, or discoloration",
            "Normal, vigorous growth",
        ],
        treatment: [
            "Continue current watering schedule",
            "Maintain good air circulation",
            "Monitor weekly for early signs of stress",
        ],
        cause: "No obvious disease-related cause was detected. Good sunlight, watering and nutrition support healthy growth.",
        action: "Continue regular watering, provide appropriate sunlight, and monitor the leaf regularly for changes."
    },
    {
        id: "pumpkin-bacterial-leaf-spot",
        plant: "Pumpkin",
        name: "Pumpkin Bacterial Leaf Spot",
        latin: "",
        category: "bacterial",
        icon: "🦠",
        healthy: false,
        symptoms: [
            "Small angular, water-soaked spots on leaves",
            "Spots may dry and fall out, leaving holes",
            "Fruit lesions in advanced infections",
        ],
        treatment: [
            "Use certified disease-free seed",
            "Avoid overhead irrigation",
            "Apply copper-based bactericide",
            "Rotate crops away from cucurbits",
        ],
        cause: "Caused by bacterial pathogens spread through water splash and contaminated seed.",
        action: "Use disease-free seed, avoid overhead watering, and apply copper-based sprays."
    },
    {
        id: "pumpkin-downy-mildew",
        plant: "Pumpkin",
        name: "Pumpkin Downy Mildew",
        latin: "",
        category: "mildew",
        icon: "🍃",
        healthy: false,
        symptoms: [
            "Yellow angular spots bound by leaf veins",
            "Grey-purple fuzzy growth on leaf undersides",
            "Rapid leaf browning and collapse",
        ],
        treatment: [
            "Apply fungicide at early signs of infection",
            "Improve airflow with wider plant spacing",
            "Avoid overhead irrigation",
            "Remove and destroy infected leaves",
        ],
        cause: "Caused by a water mold favored by cool, wet, and humid conditions.",
        action: "Apply fungicide early, avoid overhead watering, and improve plant spacing."
    },
    {
        id: "pumpkin-healthy",
        plant: "Pumpkin",
        name: "Pumpkin Healthy Leaf",
        latin: "No pathogen detected",
        category: "healthy",
        icon: "🌿",
        healthy: true,
        symptoms: [
            "Uniform, healthy leaf coloration",
            "No spots, holes, curling, or discoloration",
            "Normal, vigorous growth",
        ],
        treatment: [
            "Continue current watering schedule",
            "Maintain good air circulation",
            "Monitor weekly for early signs of stress",
        ],
        cause: "No obvious disease-related cause was detected. Good sunlight, watering and nutrition support healthy growth.",
        action: "Continue regular watering, provide appropriate sunlight, and monitor the leaf regularly for changes."
    },
    {
        id: "pumpkin-mosaic-virus",
        plant: "Pumpkin",
        name: "Pumpkin Mosaic Virus",
        latin: "",
        category: "viral",
        icon: "🧬",
        healthy: false,
        symptoms: [
            "Mottled light and dark green patterns on leaves",
            "Distorted, curled young leaves",
            "Misshapen, discolored fruit",
        ],
        treatment: [
            "Remove and destroy infected plants promptly",
            "Control aphids, the main vector",
            "Use virus-free seed",
            "Manage nearby weeds that can host the virus",
        ],
        cause: "A viral disease transmitted primarily by aphids feeding on the plant.",
        action: "Remove infected plants and control aphid populations to limit further spread."
    },
    {
        id: "pumpkin-powdery-mildew",
        plant: "Pumpkin",
        name: "Pumpkin Powdery Mildew",
        latin: "",
        category: "mildew",
        icon: "🍃",
        healthy: false,
        symptoms: [
            "White powdery patches on leaves and stems",
            "Leaves yellow and become brittle over time",
            "Reduced fruit size and quality",
        ],
        treatment: [
            "Apply a sulfur or potassium bicarbonate fungicide",
            "Space plants for good air circulation",
            "Water at the base rather than overhead",
            "Remove heavily infected leaves",
        ],
        cause: "Caused by fungal pathogens favored by warm days, high humidity, and crowded plantings.",
        action: "Apply fungicide, improve spacing, and water at the base of the plant."
    }

];

function pickDisease() {

    // Slightly favor non-healthy results so demo results feel meaningful,
    // while still allowing healthy leaves to be detected.
    const healthyChance = 0.25;

    const pool = Math.random() < healthyChance
        ? DISEASES.filter(d => d.healthy)
        : DISEASES.filter(d => !d.healthy);

    return pool[Math.floor(Math.random() * pool.length)];

}


/* =====================================================
   UPLOAD + LIVE SCANNER + RESULT  (single unified flow)
===================================================== */

let currentImageData = null;

function initUploadAndDetection() {

    const fileInput = document.getElementById("leafImage");
    const selectedFile = document.getElementById("selectedFile");
    const detectButton = document.getElementById("detectButton");

    const scannerArea = document.getElementById("scannerArea");
    const scannerPlaceholder = document.getElementById("scannerPlaceholder");
    const uploadedLeaf = document.getElementById("uploadedLeaf");
    const scanStatus = document.getElementById("scanStatus");

    const analysisResult = document.getElementById("analysisResult");
    const resultLeafImage = document.getElementById("resultLeafImage");
    const resultDisease = document.getElementById("resultDisease");
    const resultDescription = document.getElementById("resultDescription");
    const resultConfidence = document.getElementById("resultConfidence");
    const resultProgress = document.getElementById("resultProgress");
    const resultSymptoms = document.getElementById("resultSymptoms");
    const resultCause = document.getElementById("resultCause");
    const resultAction = document.getElementById("resultAction");

    if (!fileInput || !detectButton || !scannerArea) return;

    const SCAN_MESSAGES = [
        "Preparing image...",
        "Extracting leaf features...",
        "Comparing with disease patterns...",
        "Calculating confidence score...",
        "Finalizing diagnosis..."
    ];

    let scanTimer = null;

    /* ---------- Upload ---------- */

    fileInput.addEventListener("change", () => {

        const file = fileInput.files?.[0];
        if (!file) return;

        if (!file.type.startsWith("image/")) {
            alert("Please select a valid image.");
            fileInput.value = "";
            return;
        }

        if (file.size > 10 * 1024 * 1024) {
            alert("Image is too large. Maximum size is 10MB.");
            fileInput.value = "";
            return;
        }

        selectedFile.textContent = file.name;
        detectButton.disabled = false;

        const reader = new FileReader();

        reader.onload = e => {

            currentImageData = e.target.result;

            uploadedLeaf.src = currentImageData;
            uploadedLeaf.classList.remove("leaf-fade-out");
            uploadedLeaf.classList.add("show");

            scannerPlaceholder.style.display = "none";
            scanStatus.textContent = "Ready to analyze";

            hideResult();

        };

        reader.readAsDataURL(file);

    });

    /* ---------- Detect ---------- */

    detectButton.addEventListener("click", () => {

        if (!currentImageData) {
            alert("Please choose a leaf image first.");
            return;
        }

        detectButton.disabled = true;
        detectButton.innerHTML =
            '<i class="fa-solid fa-spinner fa-spin"></i> Analyzing...';

        hideResult();

        // start the scanning line
        scannerArea.classList.add("scanning");

        let step = 0;
        scanStatus.textContent = SCAN_MESSAGES[0];

        clearInterval(scanTimer);

        scanTimer = setInterval(() => {

            step++;

            if (step < SCAN_MESSAGES.length) {
                scanStatus.textContent = SCAN_MESSAGES[step];
                return;
            }

            clearInterval(scanTimer);

            // scanner line stops
            scannerArea.classList.remove("scanning");
            scanStatus.textContent = "Analysis Complete ✓";

            // pause for a couple of seconds before revealing the result
            setTimeout(() => {

                // the uploaded leaf disappears from the scanner automatically
                removeLeafFromScanner();

                revealResult();

                detectButton.disabled = false;
                detectButton.innerHTML =
                    '<i class="fa-solid fa-wand-magic-sparkles"></i> Detect Disease';

            }, 1600);

        }, 550);

    });

    /* ---------- Helpers ---------- */

    function removeLeafFromScanner() {

        uploadedLeaf.classList.add("leaf-fade-out");

        setTimeout(() => {

            uploadedLeaf.classList.remove("show", "leaf-fade-out");
            uploadedLeaf.src = "";

            scannerPlaceholder.style.display = "flex";
            scanStatus.textContent = "Ready to analyze";

        }, 500);

    }

    function hideResult() {
        analysisResult.style.display = "none";
        resultProgress.style.width = "0";
    }

    function revealResult() {

        const disease = pickDisease();
        const confidence = Math.floor(80 + Math.random() * 18); // 80-97%

        resultLeafImage.src = currentImageData;

        resultDisease.textContent = disease.name;

        resultDescription.textContent = disease.healthy
            ? "No significant disease symptoms were detected. The uploaded leaf appears generally healthy."
            : `Your leaf shows symptoms commonly associated with ${disease.name}.`;

        resultConfidence.textContent = confidence + "%";

        if (resultSymptoms) {
            resultSymptoms.innerHTML = disease.symptoms
                .map(s => `<li>${s}</li>`)
                .join("");
        }

        if (resultCause) {
            resultCause.textContent = disease.cause;
        }

        if (resultAction) {
            resultAction.textContent = disease.action;
        }

        resultProgress.style.width = "0";
        analysisResult.style.display = "block";

        requestAnimationFrame(() => {
            setTimeout(() => {
                resultProgress.style.width = confidence + "%";
            }, 80);
        });

        addHistoryEntry(disease, confidence);

        analysisResult.scrollIntoView({ behavior: "smooth", block: "center" });

    }

}


/* =====================================================
   PREMIUM UPSELL BUTTON
===================================================== */

function initPremiumButton() {

    const btn = document.getElementById("premiumSubscribeBtn");
    if (!btn) return;

    btn.addEventListener("click", () => {

        // Placeholder — wire this up to your real checkout/payment flow.
        const original = btn.innerHTML;

        btn.innerHTML = '<i class="fa-solid fa-check"></i> Coming soon';
        btn.disabled = true;

        setTimeout(() => {
            btn.innerHTML = original;
            btn.disabled = false;
        }, 1800);

    });

}


/* =====================================================
   MOBILE MENU
===================================================== */

function initMobileMenu() {

    const menuButton = document.getElementById("menuButton");
    const navLinks = document.querySelector(".nav-links");

    if (!menuButton || !navLinks) return;

    menuButton.addEventListener("click", () => {
        navLinks.classList.toggle("show");
    });

    navLinks.querySelectorAll(".nav-link").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("show");
        });
    });

}


/* =====================================================
   NAV SCROLL SPY
===================================================== */

function initNavScrollSpy() {

    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll(".nav-link");

    if (!sections.length || !navLinks.length) return;

    const observer = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (!entry.isIntersecting) return;

            const id = entry.target.getAttribute("id");

            navLinks.forEach(link => {

                const href = link.getAttribute("href");

                link.classList.toggle("active", href === `#${id}`);

            });

        });

    }, { rootMargin: "-45% 0px -45% 0px", threshold: 0 });

    sections.forEach(section => observer.observe(section));

}


/* =====================================================
   NAV SEARCH -> JUMPS TO DISEASE LIBRARY
===================================================== */

function initNavSearch() {

    const navSearch = document.getElementById("navSearch");
    const diseaseSearch = document.getElementById("diseaseSearch");

    if (!navSearch) return;

    navSearch.addEventListener("keydown", e => {

        if (e.key !== "Enter") return;

        const query = navSearch.value.trim();

        document.getElementById("diseases")?.scrollIntoView({ behavior: "smooth" });

        if (diseaseSearch) {
            diseaseSearch.value = query;
            diseaseSearch.dispatchEvent(new Event("input"));
        }

    });

}


/* =====================================================
   NOTIFICATIONS — recent scan activity, from history
===================================================== */

const NOTIF_SEEN_KEY = "phytoai_notif_seen_count";

function updateNotificationDot() {

    const dot = document.getElementById("notificationDot");
    if (!dot) return;

    const total = getHistory().length;
    const seen = Number(localStorage.getItem(NOTIF_SEEN_KEY) || 0);

    dot.style.display = total > seen ? "block" : "none";

}

function renderNotifications() {

    const list = document.getElementById("notificationList");
    if (!list) return;

    const history = getHistory().slice(0, 10);

    if (!history.length) {

        list.innerHTML = `
            <div class="history-empty">
                <i class="fa-solid fa-bell-slash"></i>
                <p>No notifications yet.</p>
            </div>
        `;

        return;

    }

    list.innerHTML = history.map(item => `

        <div class="notification-item">

            <div class="notification-icon">${item.icon}</div>

            <div>
                <strong>${item.name} detected</strong>
                <span><span class="notif-confidence">${item.confidence}%</span> confidence &middot; ${item.date}</span>
            </div>

        </div>

    `).join("");

}

function initNotifications() {

    const btn = document.getElementById("notificationBtn");
    const panel = document.getElementById("notificationPanel");
    const overlay = document.getElementById("notificationOverlay");
    const closeBtn = document.getElementById("notificationClose");

    if (!btn || !panel || !overlay) return;

    updateNotificationDot();

    function open() {

        // keep only one dropdown open at a time
        closeProfile();

        renderNotifications();

        panel.classList.add("active");
        overlay.classList.add("active");

        localStorage.setItem(NOTIF_SEEN_KEY, String(getHistory().length));
        updateNotificationDot();

    }

    function close() {
        panel.classList.remove("active");
        overlay.classList.remove("active");
    }

    btn.addEventListener("click", () => {
        panel.classList.contains("active") ? close() : open();
    });

    closeBtn?.addEventListener("click", close);
    overlay.addEventListener("click", close);

    document.addEventListener("keydown", e => {
        if (e.key === "Escape") close();
    });

}


/* =====================================================
   HISTORY
===================================================== */

const HISTORY_KEY = "phytoai_history";

function getHistory() {

    try {
        return JSON.parse(localStorage.getItem(HISTORY_KEY)) || [];
    } catch {
        return [];
    }

}

function saveHistory(list) {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(list));
}

function addHistoryEntry(disease, confidence) {

    const history = getHistory();

    history.unshift({
        id: Date.now(),
        name: disease.name,
        icon: disease.icon,
        confidence,
        healthy: disease.healthy,
        date: new Date().toLocaleString(undefined, {
            month: "short",
            day: "numeric",
            hour: "2-digit",
            minute: "2-digit"
        })
    });

    saveHistory(history.slice(0, 30));
    renderHistory();
    updateNotificationDot();

}

function renderHistory() {

    const historyList = document.getElementById("historyList");
    if (!historyList) return;

    const history = getHistory();

    if (!history.length) {

        historyList.innerHTML = `
            <div class="history-empty">
                <i class="fa-solid fa-clock-rotate-left"></i>
                <p>No detections yet.</p>
            </div>
        `;

        return;

    }

    historyList.innerHTML = history.map(item => `

        <div class="history-row">

            <div class="history-image">${item.icon}</div>

            <div>${item.name}</div>

            <div>${item.date}</div>

            <div class="history-confidence">${item.confidence}%</div>

            <div>
                <button
                    class="history-remove"
                    data-id="${item.id}"
                    style="border:none;background:transparent;color:rgba(255,255,255,.5);cursor:pointer;font-size:13px;">
                    <i class="fa-solid fa-trash"></i>
                </button>
            </div>

        </div>

    `).join("");

    historyList.querySelectorAll(".history-remove").forEach(btn => {

        btn.addEventListener("click", () => {

            const id = Number(btn.dataset.id);
            const updated = getHistory().filter(h => h.id !== id);

            saveHistory(updated);
            renderHistory();

        });

    });

}

function initHistory() {

    renderHistory();

    const clearBtn = document.getElementById("clearHistory");

    clearBtn?.addEventListener("click", () => {

        if (!getHistory().length) return;

        if (confirm("Clear all detection history?")) {
            saveHistory([]);
            renderHistory();
        }

    });

}


/* =====================================================
   DISEASE LIBRARY SEARCH
===================================================== */

function initDiseaseSearch() {

    const input = document.getElementById("diseaseSearch");
    const cards = document.querySelectorAll(".disease-card:not(.view-more-card)");

    if (!input || !cards.length) return;

    input.addEventListener("input", () => {

        const query = input.value.trim().toLowerCase();

        cards.forEach(card => {

            const name = card.querySelector("h3")?.textContent.toLowerCase() || "";
            const tag = card.querySelector(".disease-tag")?.textContent.toLowerCase() || "";
            const desc = card.querySelector("p")?.textContent.toLowerCase() || "";

            const match = name.includes(query) || tag.includes(query) || desc.includes(query);

            card.style.display = match ? "" : "none";

        });

    });

}


/* =====================================================
   DISEASE IMAGE ZOOM LIGHTBOX
===================================================== */

function initDiseaseLightbox() {

    const grid = document.getElementById("diseasesGrid");
    const lightbox = document.getElementById("imageLightbox");
    const lightboxImage = document.getElementById("lightboxImage");
    const lightboxCaption = document.getElementById("lightboxCaption");
    const closeBtn = document.getElementById("lightboxClose");

    if (!grid || !lightbox) return;

    function openLightbox(img, caption) {

        lightboxImage.src = img.src;
        lightboxImage.alt = img.alt || "";
        lightboxCaption.textContent = caption || "";

        lightbox.classList.add("active");
        document.body.style.overflow = "hidden";

    }

    function closeLightbox() {

        lightbox.classList.remove("active");
        document.body.style.overflow = "";

        // clear the src after the fade-out so nothing flashes on next open
        setTimeout(() => { lightboxImage.src = ""; }, 300);

    }

    grid.addEventListener("click", event => {

        const img = event.target.closest(".disease-image img");
        if (!img) return;

        const card = img.closest(".disease-card");
        const name = card?.querySelector("h3")?.textContent.trim() || "";

        openLightbox(img, name);

    });

    closeBtn?.addEventListener("click", closeLightbox);

    lightbox.addEventListener("click", event => {
        if (event.target === lightbox) closeLightbox();
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") closeLightbox();
    });

}


/* =====================================================
   FEEDBACK FORM
===================================================== */

function initFeedback() {

    const stars = document.querySelectorAll("#stars i");
    const form = document.getElementById("feedbackForm");

    let rating = 0;

    stars.forEach(star => {

        star.addEventListener("click", () => {
            rating = Number(star.dataset.rating);
            updateStars();
        });

        star.addEventListener("mouseenter", () => {

            const hoverValue = Number(star.dataset.rating);

            stars.forEach(s => {
                s.classList.toggle("fa-solid", Number(s.dataset.rating) <= hoverValue);
                s.classList.toggle("fa-regular", Number(s.dataset.rating) > hoverValue);
            });

        });

    });

    document.getElementById("stars")?.addEventListener("mouseleave", updateStars);

    function updateStars() {

        stars.forEach(s => {

            const active = Number(s.dataset.rating) <= rating;

            s.classList.toggle("fa-solid", active);
            s.classList.toggle("fa-regular", !active);

        });

    }

    form?.addEventListener("submit", e => {

        e.preventDefault();

        const textarea = document.getElementById("feedback");
        if (!textarea.value.trim()) return;

        const button = form.querySelector("button");
        const originalHTML = button.innerHTML;

        button.innerHTML = '<i class="fa-solid fa-check"></i> Thank you!';
        button.disabled = true;

        setTimeout(() => {

            button.innerHTML = originalHTML;
            button.disabled = false;

            textarea.value = "";
            rating = 0;
            updateStars();

        }, 2200);

    });

}


/* =====================================================
   LEARN SECTION HELPERS (used via inline onclick)
===================================================== */

function goToDiseases() {
    document.getElementById("diseases")?.scrollIntoView({ behavior: "smooth" });
}

function openPlantInfo(html) {

    const modal = document.getElementById("plantInfoModal");
    const content = document.getElementById("plantInfoContent");

    if (!modal || !content) return;

    content.innerHTML = html;
    modal.classList.add("active");

}

function closePlantInfo() {
    document.getElementById("plantInfoModal")?.classList.remove("active");
}

window.goToDiseases = goToDiseases;
window.openPlantInfo = openPlantInfo;
window.closePlantInfo = closePlantInfo;