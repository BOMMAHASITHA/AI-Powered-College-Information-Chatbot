// Select elements
const chatbotToggler = document.querySelector("#chatbot-toggler");
const closeChatbot = document.querySelector("#close-chatbot");
const chatBody = document.querySelector(".chat-body");
const messageInput = document.querySelector(".message-input");
const chatForm = document.querySelector(".chat-form");
//const chatInput = document.querySelector(".message-input");


// Toggle chatbot
chatbotToggler.addEventListener("click", () => {
  document.body.classList.toggle("show-chatbot");
});
closeChatbot.addEventListener("click", () => {
  document.body.classList.remove("show-chatbot");
});

// Append message
function appendMessage(text, type = "bot") {
  const div = document.createElement("div");
  div.classList.add("message", type === "bot" ? "bot-message" : "user-message");
  div.innerHTML = `<div class="message-text">${text}</div>`;
  chatBody.appendChild(div);
  chatBody.scrollTo({ top: chatBody.scrollHeight, behavior: "smooth" });
}

// Handle option clicks
document.addEventListener("click", e => {
  if (e.target.classList.contains("option-btn")) {
    const option = e.target.dataset.option;
    if (option === "cutoff") {
      appendMessage("I want to know about cutoff ranks.", "user");
      appendMessage("Sure! Please mention year, branch, and category (e.g. 'CSE OC 2024').", "bot");
    }
    if (option === "courses") {
      appendMessage("I want to know about courses offered.", "user");
      appendMessage("📚 Are you looking for B.Tech, M.Tech, or MBA programs?", "bot");
    }
  }
});

function handleCourseQuery(query) {
  query = query.toLowerCase();
  let response = "";

  const formatList = (items) => {
    return `<div style="
      max-height: 200px; 
      overflow-y: auto; 
      padding-right: 8px; 
      margin: 8px 0;
      border-left: 3px solid #5350C4;
      background: #f8f8ff;
      border-radius: 6px;
    ">
      <ul style="list-style: disc; padding-left: 20px; margin: 10px 0;">
        ${items.map(course => `<li style="margin: 6px 0;">${course}</li>`).join("")}
      </ul>
    </div>`;
  };

  if (query.includes("undergraduate") || query.includes("ug") || query.includes("b.tech")) {
    response = `<b>📚 B.Tech Programs:</b>${formatList(courses[0]["B.Tech"])}`;
  } 
  else if (query.includes("postgraduate") || query.includes("pg") || query.includes("m.tech")) {
    response = `<b>🎓 M.Tech Programs:</b>${formatList(courses[0]["M.Tech"])}`;
  } 
  else if (query.includes("mba")) {
    response = `<b>💼 MBA Specializations:</b>${formatList(courses[0]["MBA"])}`;
  }
  else {
    response = "🤔 Could you clarify? Are you looking for B.Tech, M.Tech, or MBA programs?";
  }

  appendMessage(response, "bot");
}

// Function to handle sending message
function sendMessage() {
  const message = chatInput.value.trim();
  if (message) {
    // 👉 Replace this with your chatbot’s code that displays/sends the message
    console.log("Sending:", message);

    chatInput.value = ""; // clear input after sending
  }
}
/*
// Handle Enter & Shift+Enter
chatInput.addEventListener("keydown", function (e) {
  if (e.key === "Enter") {
    if (e.shiftKey) {
      // allow newline
      return;
    } else {
      e.preventDefault(); // stop default newline
      sendMessage();
    }
  }
});

// Handle send button (form submit)
chatForm.addEventListener("submit", function (e) {
  e.preventDefault();
  sendMessage();
});
*/

/*
function handleCourseQuery(query) {
  query = query.toLowerCase();
  let response = "";

  const formatList = (items) => {
    return `<ul style="margin: 8px 0; padding-left: 18px;">
      ${items.map(course => `<li style="margin: 4px 0;">${course}</li>`).join("")}
    </ul>`;
  };

  if (query.includes("undergraduate") || query.includes("ug") || query.includes("b.tech")) {
    response = `<b>📚 B.Tech Programs:</b>${formatList(courses[0]["B.Tech"])}`;
  } 
  else if (query.includes("postgraduate") || query.includes("pg") || query.includes("m.tech")) {
    response = `<b>🎓 M.Tech Programs:</b>${formatList(courses[0]["M.Tech"])}`;
  } 
  else if (query.includes("mba")) {
    response = `<b>💼 MBA Specializations:</b>${formatList(courses[0]["MBA"])}`;
  }
  else {
    response = "🤔 Could you clarify? Are you looking for B.Tech, M.Tech, or MBA programs?";
  }

  appendMessage(response, "bot");
}
*/

// --- COURSE HANDLER ---
/*function handleCourseQuery(query) {
  query = query.toLowerCase();
  let response = "";

  if (query.includes("undergraduate") || query.includes("ug") || query.includes("b.tech")) {
    response = `<b>B.Tech Programs:</b><br> ${courses[0]["B.Tech"].join("<br>")}`;
  } 
  else if (query.includes("postgraduate") || query.includes("pg") || query.includes("m.tech")) {
    response = `<b>M.Tech Programs:</b><br> ${courses[0]["M.Tech"].join("<br>")}`;
  } 
  else if (query.includes("mba")) {
    response = `<b>MBA Specializations:</b><br> ${courses[0]["MBA"].join("<br>")}`;
  }
  else {
    response = "🤔 Could you clarify? Are you looking for B.Tech, M.Tech, or MBA programs?";
  }

  appendMessage(response, "bot");
}
*/
// --- CUTOFF HANDLER ---

const branchAliases = {
  "CSE": ["cse", "computer science"],
  "IT": ["it", "information technology"],
  "AI&ML": ["ai&ml", "aiml", "artificial intelligence and machine learning"],
  "AI&DS": ["ai&ds", "aids", "artificial intelligence and data science"],
  "CYBER SECURITY": ["cyber security", "cyber", "cybersecurity"],
  "ECE": ["ece", "electronics and communication", "electronics and communication engineering"],
  "EEE": ["eee", "electrical"],
  "CIVIL": ["civil", "civil engineering"],
  "MECHANICAL": ["mech", "mechanical"]
};

function detectBranch(text) {
  text = text.toLowerCase();
  for (let key in branchAliases) {
    if (branchAliases[key].some(alias => text.includes(alias))) return key;
  }
  return null;
}

function getAnswer(query) {
  query = query.toLowerCase();

  let yearMatch = query.match(/20\d{2}/);
  let year = yearMatch ? parseInt(yearMatch[0]) : null;
  let branch = detectBranch(query);

  let category = null;
  if (query.includes("oc")) category = "OC";
  else if (query.includes("bc_a") || query.includes("bc-a") || query.includes("bca")) category = "BC_A";
  else if (query.includes("bc_b") || query.includes("bc-b") || query.includes("bcb")) category = "BC_B";
  else if (query.includes("bc_c")) category = "BC_C";
  else if (query.includes("bc_d")) category = "BC_D";
  else if (query.includes("bc_e")) category = "BC_E";
  else if (query.includes("sc")) category = "SC";
  else if (query.includes("st")) category = "ST";

  const wantsOpen = query.includes("open");
  const wantsClose = query.includes("close");

  if (!year || !branch || !category) {
    return "🤔 Can you clearly mention what you need? (e.g. 'CSE OC 2024' or 'ECE SC 2023 open')";
  }

  let row = cutoffData.find(r => parseInt(r.Year) === year && r.Branch.trim().toUpperCase() === branch);
  if (!row) return `⚠️ No data found for ${branch} in ${year}.`;

  let openKey = category.includes("BC") ? `${category} Open` : `${category}_Open`;
  let closeKey = category.includes("BC") ? `${category} Close` : `${category}_Close`;

  let openRank = row[openKey] || "N/A";
  let closeRank = row[closeKey] || "N/A";

  let response = `${branch} ${year} (${category}) → `;
  if (wantsOpen && !wantsClose) {
    response += `Opening Rank: ${openRank}`;
  } else if (wantsClose && !wantsOpen) {
    response += `Closing Rank: ${closeRank}`;
  } else {
    response += `Opening Rank: ${openRank}, Closing Rank: ${closeRank}`;
  }

  return response;
}

// --- MAIN MESSAGE HANDLER ---
chatForm.addEventListener("submit", e => {
  e.preventDefault();
  const query = messageInput.value.trim();
  if (!query) return;

  appendMessage(query, "user");

  // Decide if this is a course query or cutoff query
  if (query.toLowerCase().includes("course") || query.toLowerCase().includes("program") ||
      query.toLowerCase().includes("undergraduate") || query.toLowerCase().includes("postgraduate") ||
      query.toLowerCase().includes("b.tech") || query.toLowerCase().includes("m.tech") || query.toLowerCase().includes("mba")) {
    handleCourseQuery(query);
  } else {
    appendMessage(getAnswer(query), "bot");
  }

  messageInput.value = "";
});
