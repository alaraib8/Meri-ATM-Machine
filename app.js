console.log("ATM Machine Loaded");
// Account object jisme account ki saari info store hai
var account = {
  number: "123456", // Account number
  pin: "1234", // PIN code
  name: "To Meri ATM Machine", // Account holder ka naam
  balance: 1000, // Account ka starting balance
  history: [] // Transactions (deposit/withdraw) ko store karne ke liye array
};

// HTML elements ko JS me access kar rahe hain unke IDs se
var loginScreen = document.getElementById("login-screen"); // Login screen div
var menuScreen = document.getElementById("menu-screen"); // Menu screen div (after login)
var loginMsg = document.getElementById("login-msg"); // Login message (error or logout msg)
var welcome = document.getElementById("welcome"); // Welcome text (name show karne ke liye)
var output = document.getElementById("output"); // Result/output box (balance, deposit, withdraw result)
var historyBox = document.getElementById("history"); // Transaction history show karne wala box

// Login button pe click event lagaya gaya hai
document.getElementById("loginBtn").addEventListener("click", () => {
  var acc = document.getElementById("account").value.trim(); // User se account number input liya aur trim() se spaces hata diye
  var pin = document.getElementById("pin").value.trim(); // User se pin input liya aur trim() se spaces hata diye

  // Check karte hain agar entered acc & pin sahi hain
  if (acc === account.number && pin === account.pin) {
    loginScreen.classList.add("hidden"); // Login screen ko hide kar diya
    menuScreen.classList.remove("hidden"); // Menu screen ko show kar diya
    welcome.textContent = "Welcome, " + account.name; // Naam ke sath welcome message show kar diya
    output.innerHTML = ""; // Output box ko clear kar diya
    renderHistory(); // Transaction history show karne ke liye function call
  } else {
    loginMsg.textContent = "Invalid account or PIN"; // Agar galat input hua to error msg show karo
  }
});

// Function: Balance show karne ke liye
function showBalance() {
  output.innerHTML = "<p>Balance: $" + account.balance + "</p>"; // Balance ko paragraph me display karta hai
}

// Function: Deposit karne ke liye
function deposit() {
  var amount = Number(document.getElementById("deposit-amount").value); // Input amount liya aur number me convert kiya
  if (amount > 0) { // Agar amount positive hai
    account.balance += amount; // Balance me amount add kar diya
    account.history.unshift({ type: "Deposit", amount, date: new Date().toLocaleString() }); // Transaction history me add kiya (latest top pe)
    output.innerHTML = "<p>Deposited $" + amount + "<br>New Balance: $" + account.balance + "</p>"; // Deposit result show kiya
    document.getElementById("deposit-amount").value = ""; // Input box clear kiya
    renderHistory(); // Updated history dikhane ke liye function call
  } else {
    output.innerHTML = "<p style='color:red'>Invalid deposit amount</p>"; // Agar amount galat hai to error msg
  }
}

// Function: Withdraw karne ke liye
function withdraw() {
  var amount = Number(document.getElementById("withdraw-amount").value); // Withdraw input liya aur number me convert kiya
  if (amount > 0 && amount <= account.balance) { // Agar amount valid hai aur balance me available hai
    account.balance -= amount; // Balance me se amount minus kiya
    account.history.unshift({ type: "Withdraw", amount, date: new Date().toLocaleString() }); // History me withdraw add kiya
    output.innerHTML = "<p>Withdrawn $" + amount + "<br>New Balance: $" + account.balance + "</p>"; // Result show kiya
    document.getElementById("withdraw-amount").value = ""; // Input clear kiya
    renderHistory(); // Updated history show ki
  } else {
    output.innerHTML = "<p style='color:red'>Invalid or insufficient balance</p>"; // Agar amount galat ya balance kam ho
  }
}

// Function: Logout karne ke liye
function logout() {
  menuScreen.classList.add("hidden"); // Menu screen hide kar di
  loginScreen.classList.remove("hidden"); // Login screen show kar di
  document.getElementById("account").value = ""; // Account input clear
  document.getElementById("pin").value = ""; // Pin input clear
  loginMsg.textContent = "You have logged out."; // Logout message show
}

// Function: Transaction history render karne ke liye
function renderHistory() {
  historyBox.innerHTML = ""; // Pehle history box ko clear karo
  if (account.history.length === 0) { // Agar koi transaction nahi hui
    historyBox.innerHTML = "<p>No transactions yet.</p>"; // Ye msg show karo
    return; // Aur function yahan end kar do
  }
  account.history.forEach(tx => { // Har transaction ke liye loop chalao
    var div = document.createElement("div"); // Ek new div banao
    div.className = "tx"; // Usko class 'tx' do (styling ke liye)
    div.textContent = `${tx.date} — ${tx.type}: $${tx.amount}`; // Transaction ka text likho
    historyBox.appendChild(div); // Div ko history box me add kar do
  });
}
