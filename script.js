const passwordInput = document.getElementById("password");
const meterFill = document.getElementById("meterFill");
const strengthLabel = document.getElementById("strengthLabel");
const scoreText = document.getElementById("scoreText");
const feedback = document.getElementById("feedback");
const rules = {
  length: value => value.length >= 12,
  upper: value => /[A-Z]/.test(value),
  lower: value => /[a-z]/.test(value),
  number: value => /[0-9]/.test(value),
  symbol: value => /[^A-Za-z0-9]/.test(value)
};

function checkPassword() {
  const value = passwordInput.value;
  let score = 0;
  Object.entries(rules).forEach(([name, test]) => {
    const passed = test(value);
    if (passed) score++;
    document.querySelector(`[data-rule="${name}"]`).classList.toggle("pass", passed);
  });
  scoreText.textContent = `${score} / 5 checks`;
  meterFill.style.width = `${score * 20}%`;
  const labels = ["Very weak", "Weak", "Fair", "Good", "Strong", "Very strong"];
  strengthLabel.textContent = value ? labels[score] : "Not checked";
  const colors = ["#dc6b5e", "#dc6b5e", "#e6a23c", "#e6a23c", "#15966a", "#15966a"];
  meterFill.style.background = colors[score];
  feedback.textContent = value
    ? (score === 5 ? "Great! Your password meets all five basic checks." : "Try meeting more checks to improve your password.")
    : "Your password is checked in your browser and is not saved or sent anywhere.";
}
passwordInput.addEventListener("input", checkPassword);

document.getElementById("toggleVisibility").addEventListener("click", event => {
  const showing = passwordInput.type === "text";
  passwordInput.type = showing ? "password" : "text";
  event.currentTarget.textContent = showing ? "Show" : "Hide";
});

const lengthInput = document.getElementById("length");
lengthInput.addEventListener("input", () => {
  document.getElementById("lengthValue").textContent = lengthInput.value;
});

function secureRandomIndex(max) {
  const range = 256 - (256 % max);
  const byte = new Uint8Array(1);
  let value;
  do {
    crypto.getRandomValues(byte);
    value = byte[0];
  } while (value >= range);
  return value % max;
}
function shuffleSecure(items) {
  for (let i = items.length - 1; i > 0; i--) {
    const j = secureRandomIndex(i + 1);
    [items[i], items[j]] = [items[j], items[i]];
  }
  return items;
}
function generatePassword() {
  const groups = [];
  if (document.getElementById("includeUpper").checked) groups.push("ABCDEFGHJKLMNPQRSTUVWXYZ");
  if (document.getElementById("includeLower").checked) groups.push("abcdefghijkmnopqrstuvwxyz");
  if (document.getElementById("includeNumbers").checked) groups.push("23456789");
  if (document.getElementById("includeSymbols").checked) groups.push("!@#$%&*+-=?_");
  if (!groups.length) {
    alert("Select at least one character type.");
    return;
  }
  const all = groups.join("");
  const length = Number(lengthInput.value);
  const chars = groups.map(group => group[secureRandomIndex(group.length)]);
  while (chars.length < length) chars.push(all[secureRandomIndex(all.length)]);
  const password = shuffleSecure(chars).join("");
  document.getElementById("generated").textContent = password;
  document.getElementById("copy").disabled = false;
  document.getElementById("copyStatus").textContent = "Generated on this device. Use a different password for each account.";
}
document.getElementById("generate").addEventListener("click", generatePassword);
document.getElementById("copy").addEventListener("click", async () => {
  const value = document.getElementById("generated").textContent;
  try {
    await navigator.clipboard.writeText(value);
    document.getElementById("copyStatus").textContent = "Password copied to clipboard.";
  } catch {
    document.getElementById("copyStatus").textContent = "Clipboard access is unavailable. Select and copy the password manually.";
  }
});
