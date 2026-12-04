
const hustles = [
    {
      name: "Graphic Designer", icon: "🎨",
      desc: "Create logos, posters, social media posts and visual designs.",
      skills: ["Graphic Design"],
      interests: ["Creativity", "Business", "Social Media"],
      time: 2, budget: 1, exp: 0,
      earning: "Rs. 15,000–60,000/month"
    },
    {
      name: "Content Writer", icon: "✍️",
      desc: "Write articles, blogs, website content and product descriptions.",
      skills: ["Writing", "Communication"],
      interests: ["Creativity", "Business"],
      time: 2, budget: 0, exp: 0,
      earning: "Rs. 10,000–50,000/month"
    },
    {
      name: "Web Developer", icon: "💻",
      desc: "Build and design websites for businesses and clients.",
      skills: ["Programming"],
      interests: ["Technology", "Business"],
      time: 4, budget: 1, exp: 1,
      earning: "Rs. 25,000–100,000/month"
    },
    {
      name: "Video Editor", icon: "🎬",
      desc: "Edit videos, reels, shorts and content for creators.",
      skills: ["Video Editing"],
      interests: ["Creativity", "Social Media"],
      time: 2, budget: 1, exp: 0,
      earning: "Rs. 15,000–70,000/month"
    },
    {
      name: "Social Media Manager", icon: "📱",
      desc: "Manage social media pages, content and engagement.",
      skills: ["Social Media", "Communication", "Writing"],
      interests: ["Social Media", "Business", "Creativity"],
      time: 2, budget: 0, exp: 0,
      earning: "Rs. 15,000–60,000/month"
    },
    {
      name: "Online Tutor", icon: "📚",
      desc: "Teach students online and help them understand subjects.",
      skills: ["Teaching", "Communication"],
      interests: ["Education"],
      time: 2, budget: 0, exp: 0,
      earning: "Rs. 10,000–50,000/month"
    },
    {
      name: "Virtual Assistant", icon: "🧑‍💼",
      desc: "Help businesses with emails, scheduling and daily tasks.",
      skills: ["Communication", "Writing"],
      interests: ["Business", "Technology"],
      time: 2, budget: 0, exp: 0,
      earning: "Rs. 15,000–50,000/month"
    },
    {
      name: "Affiliate Marketer", icon: "🔗",
      desc: "Promote products online and earn commission from sales.",
      skills: ["Social Media", "Communication", "Writing"],
      interests: ["Business", "Social Media"],
      time: 2, budget: 0, exp: 0,
      earning: "Variable income"
    },
    {
      name: "Data Entry Freelancer", icon: "⌨️",
      desc: "Enter, organize and manage information for clients.",
      skills: ["Communication"],
      interests: ["Technology", "Business"],
      time: 1, budget: 0, exp: 0,
      earning: "Rs. 8,000–35,000/month"
    },
    {
      name: "Thumbnail Designer", icon: "🖼️",
      desc: "Design attractive thumbnails for YouTube videos.",
      skills: ["Graphic Design"],
      interests: ["Creativity", "Social Media"],
      time: 1, budget: 0, exp: 0,
      earning: "Rs. 10,000–45,000/month"
    },
    {
      name: "Photographer", icon: "📸",
      desc: "Take and edit photos for products, events or clients.",
      skills: ["Photography"],
      interests: ["Creativity", "Business"],
      time: 4, budget: 2, exp: 1,
      earning: "Rs. 15,000–80,000/month"
    },
    {
      name: "Online Reseller", icon: "🛍️",
      desc: "Sell products online through social media or marketplaces.",
      skills: ["Communication", "Social Media"],
      interests: ["Business", "Social Media"],
      time: 2, budget: 1, exp: 0,
      earning: "Variable income"
    }
  ];
  
  // HELPERS
  const $ = id => document.getElementById(id);
  
  function selected(name) {
    return [...document.querySelectorAll(`[name="${name}"]:checked`)]
      .map(input => input.type === "checkbox" ? input.value : Number(input.value));
  }
  
  function overlap(user, required) {
    if (!required.length) return 100;
    const matched = required.filter(item => user.includes(item)).length;
    return matched / required.length * 100;
  }
  
  function levelScore(user, required) {
    if (user >= required) return 100;
    if (required - user === 1) return 65;
    return 30;
  }
  
  function getProfile() {
    return {
      skills: selected("skills"),
      interests: selected("interests"),
      time: selected("time")[0],
      budget: selected("budget")[0],
      experience: selected("experience")[0]
    };
  }
  
  // MATCHING ALGORITHM
  function matchScore(h, p) {
    const skill = overlap(p.skills, h.skills);
    const interest = overlap(p.interests, h.interests);
    const time = levelScore(p.time, h.time);
    const budget = levelScore(p.budget, h.budget);
    const exp = levelScore(p.experience, h.exp);
  
    return Math.round(
      skill * 0.40 +
      interest * 0.25 +
      time * 0.15 +
      budget * 0.10 +
      exp * 0.10
    );
  }
  
  function getMatches(profile) {
    return hustles.map(h => ({
      ...h,
      score: matchScore(h, profile)
    })).sort((a, b) => b.score - a.score);
  }
  
  // RESULT CARD
  function cardHTML(h) {
    return `
      <div class="match-card">
        <div class="match-top">
          <div class="match-icon">${h.icon}</div>
          <div>
            <h3>${h.name}</h3>
            <p>${h.desc}</p>
          </div>
          <div class="match-score">${h.score}% Match</div>
        </div>
  
        <div class="progress-track">
          <div class="progress-fill" data-score="${h.score}"></div>
        </div>
  
        <div class="match-details">
          <div class="detail-box">
            <strong>💰 Estimated Earnings</strong>
            <p>${h.earning}</p>
          </div>
          <div class="detail-box">
            <strong>⏰ Daily Time</strong>
            <p>${h.time} hour(s) or more</p>
          </div>
        </div>
  
        <div class="match-tags">
          ${h.skills.map(s => `<span class="match-tag">${s}</span>`).join("")}
        </div>
  
        <p class="match-reasons">
          <strong>Why this matches:</strong>
          ${h.skills.filter(s => selected("skills").includes(s)).join(", ") || "Explore this opportunity to develop new skills"}.
        </p>
      </div>
    `;
  }
  
  // ALL HUSTLES CARDS
  function allCardHTML(h) {
    return `
      <div class="all-hustle-card">
        <div class="match-icon">${h.icon}</div>
        <h3>${h.name}</h3>
        <p>${h.desc}</p>
        <br>
        <strong>💰 ${h.earning}</strong>
      </div>
    `;
  }
  
  // VALIDATION
  function validate() {
    const checks = [
      ["skills", "skillsError", "Please select at least one skill."],
      ["interests", "interestsError", "Please select at least one interest."],
      ["time", "timeError", "Please select your available time."],
      ["budget", "budgetError", "Please select your budget."],
      ["experience", "experienceError", "Please select your experience."]
    ];
  
    let valid = true;
  
    checks.forEach(([name, errorId, message]) => {
      const chosen = selected(name);
      $(errorId).textContent = chosen.length ? "" : message;
      if (!chosen.length) valid = false;
    });
  
    return valid;
  }
  
  // FORM SUBMISSION
  $("matchForm").addEventListener("submit", function(e) {
    e.preventDefault();
  
    if (!validate()) return;
  
    const profile = getProfile();
    const matches = getMatches(profile).slice(0, 5);
  
    $("resultsSummary").textContent =
      "Here are the top 5 side hustles matched with your profile.";
  
    $("resultsList").innerHTML = matches.map(cardHTML).join("");
    $("results").classList.add("show");
    $("allHustlesArea").classList.remove("show");
  
    // Animate progress bars
    setTimeout(() => {
      document.querySelectorAll(".progress-fill").forEach(bar => {
        bar.style.width = bar.dataset.score + "%";
      });
    }, 100);
  
    $("results").scrollIntoView({ behavior: "smooth" });
  });
  
  // CLEAR ERRORS WHEN INPUT CHANGES
  document.querySelectorAll("#matchForm input").forEach(input => {
    input.addEventListener("change", () => {
      const error = $(input.name + "Error");
      if (error) error.textContent = "";
    });
  });
  
  // EXPLORE ALL
  $("exploreAllButton").addEventListener("click", () => {
    $("allHustlesGrid").innerHTML = hustles.map(allCardHTML).join("");
    $("allHustlesArea").classList.toggle("show");
    $("allHustlesArea").scrollIntoView({ behavior: "smooth" });
  });
  
  // TRY AGAIN
  $("tryAgainButton").addEventListener("click", () => {
    $("matchForm").reset();
    $("results").classList.remove("show");
    $("allHustlesArea").classList.remove("show");
  
    document.querySelectorAll(".validation-message")
      .forEach(error => error.textContent = "");
  
    $("finder").scrollIntoView({ behavior: "smooth" });
  });
  
  // MOBILE MENU
  $("menuToggle").addEventListener("click", () => {
    document.querySelector(".nav-links").classList.toggle("open");
  });
  
  document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
      document.querySelector(".nav-links").classList.remove("open");
    });
  });
  
  console.log("SideHustle Matchmaker is ready!");
  