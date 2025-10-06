let accountBalance = 1000;
let cashBalance = 1000;

// อัปเดตยอดเงินจาก input
function updateBalance() {
    const accountInput = parseFloat(document.getElementById('accountBalance').value);
    const cashInput = parseFloat(document.getElementById('cashBalance').value);

    if (isNaN(accountInput) || isNaN(cashInput) || accountInput < 0 || cashInput < 0) {
        alert("Please enter valid, non-negative numbers.");
        return;
    }

    accountBalance = accountInput;
    cashBalance = cashInput;

    logMessage(`Balances updated:\nAccount = ${accountBalance}\nCash = ${cashBalance}`);
    refreshInputs();
}

// ฝากหรือถอนเงิน
function processTransaction() {
    const operation = document.getElementById('operation').value;
    const amount = parseFloat(document.getElementById('amount').value);

    if (!amount || isNaN(amount) || amount <= 0) {
        alert("Please enter a valid amount!");
        return;
    }

    if (operation === 'deposit') {
        if (cashBalance >= amount) {
            cashBalance -= amount;
            accountBalance += amount;
            logMessage(`Deposited ${amount}\nAccount = ${accountBalance}\nCash = ${cashBalance}`);
        } else {
            alert("Not enough cash to deposit!");
        }
    } else if (operation === 'withdraw') {
        if (accountBalance >= amount) {
            accountBalance -= amount;
            cashBalance += amount;
            logMessage(`Withdrew ${amount}\nAccount = ${accountBalance}\nCash = ${cashBalance}`);
        } else {
            alert("Not enough account balance to withdraw!");
        }
    }

    refreshInputs();
}

// แปลงสกุลเงิน (1 USD = 35 THB)
function convertCurrency() {
    const input = parseFloat(document.getElementById('inputBalance').value);
    const currency = document.getElementById('currency').value;

    if (isNaN(input) || input < 0) {
        alert("Please enter a valid input amount!");
        return;
    }

    let output;
    if (currency === 'USD') {
        output = input * 35; // USD ➜ THB
    } else {
        output = input / 35; // THB ➜ USD
    }

    document.getElementById('outputBalance').innerText = output.toFixed(2);
    logMessage(`Converted ${input} ${currency} ➜ ${output.toFixed(2)} ${currency === "USD" ? "THB" : "USD"}`);
}

// แสดงข้อความ log พร้อมเวลา
function logMessage(msg) {
    const log = document.getElementById('log');
    const timestamp = new Date().toLocaleTimeString();
    log.innerText = `[${timestamp}] ${msg}\n\n` + log.innerText;
}

// ซิงค์ค่าใน input ให้ตรงกับตัวแปร
function refreshInputs() {
    document.getElementById('accountBalance').value = accountBalance.toFixed(2);
    document.getElementById('cashBalance').value = cashBalance.toFixed(2);
}

