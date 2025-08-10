document.addEventListener("DOMContentLoaded", () => {
  const genderSelect = document.getElementById("gender");
  const hipsGroup = document.getElementById("hips-group");
  const outputDiv = document.getElementById("output");

  // Toggle hips field based on gender
  genderSelect.addEventListener("change", () => {
    if (genderSelect.value === "women") {
      hipsGroup.style.display = "block";
    } else {
      hipsGroup.style.display = "none";
    }
  });

  // Initial state
  if (genderSelect.value === "men") hipsGroup.style.display = "none";
});

function convertSize() {
  const gender = document.getElementById("gender").value;
  const unit = document.getElementById("unit").value;

  let chest = parseFloat(document.getElementById("chest").value);
  let waist = parseFloat(document.getElementById("waist").value);
  let hips = gender === "women" ? parseFloat(document.getElementById("hips").value) : 0;

  const outputDiv = document.getElementById("output");

  if (!chest || !waist || (gender === "women" && !hips)) {
    outputDiv.style.display = "block";
    outputDiv.innerHTML = "<p style='color:red;'>Please enter all required measurements.</p>";
    return;
  }

  // Convert inches to cm if needed
  if (unit === "in") {
    chest *= 2.54;
    waist *= 2.54;
    hips *= 2.54;
  }

  let result = gender === "women"
    ? getWomenSize(chest, waist, hips)
    : getMenSize(chest, waist);

  outputDiv.style.display = "block";
  outputDiv.innerHTML = result;
}

function getWomenSize(bust, waist, hips) {
  const sizes = [
    { size: "XS / 34", bust: [80, 83], waist: [60, 63], hips: [86, 89] },
    { size: "S / 36",  bust: [84, 87], waist: [64, 67], hips: [90, 93] },
    { size: "M / 38",  bust: [88, 91], waist: [68, 71], hips: [94, 97] },
    { size: "L / 40",  bust: [92, 95], waist: [72, 75], hips: [98, 101] },
    { size: "XL / 42", bust: [96, 99], waist: [76, 79], hips: [102, 105] }
  ];

  const foundSize = sizes.find(s =>
    bust >= s.bust[0] && bust <= s.bust[1] &&
    waist >= s.waist[0] && waist <= s.waist[1] &&
    hips >= s.hips[0] && hips <= s.hips[1]
  );

  if (!foundSize) return "<p>No size match found for the given measurements.</p>";

  return `
    <p><strong>H&M:</strong> ${foundSize.size}</p>
    <p><strong>Zara:</strong> ${foundSize.size}</p>
  `;
}

function getMenSize(chest, waist) {
  const sizes = [
    { size: "S / 44", chest: [88, 91], waist: [76, 79] },
    { size: "M / 46", chest: [92, 95], waist: [80, 83] },
    { size: "L / 48", chest: [96, 99], waist: [84, 87] },
    { size: "XL / 50", chest: [100, 103], waist: [88, 91] }
  ];

  const foundSize = sizes.find(s =>
    chest >= s.chest[0] && chest <= s.chest[1] &&
    waist >= s.waist[0] && waist <= s.waist[1]
  );

  if (!foundSize) return "<p>No size match found for the given measurements.</p>";

  return `
    <p><strong>H&M:</strong> ${foundSize.size}</p>
    <p><strong>Zara:</strong> ${foundSize.size}</p>
  `;
}

document.addEventListener("DOMContentLoaded", function() {
  const startBtn = document.querySelector(".start-btn");

  if (startBtn) {
    startBtn.addEventListener("click", function(event) {
      event.preventDefault(); // prevent instant jump
      startBtn.classList.add("clicked");

      // Add a small delay for a smooth exit animation
      setTimeout(() => {
        window.location.href = "index.html";
      }, 500);
    });
  }
});
