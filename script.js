function calculateTax() {
    let hourlyIncome = Number(document.getElementById("hourlyIncome").value);
    let hoursWorked = Number(document.getElementById("hoursWorked").value);
    let weeksWorked = Number(document.getElementById("weeksWorked").value);
    let extraIncome = Number(document.getElementById("extraIncome").value);
    let superRate = Number(document.getElementById("superRate").value);
    let hasExpenses = document.getElementById("hasExpenses").checked;
    let expenses = Number(document.getElementById("expenses").value);

    let grossPay = (hourlyIncome * hoursWorked * weeksWorked) + extraIncome;

    let taxableIncome = grossPay;

    if (hasExpenses) {
        taxableIncome = grossPay - expenses;
    }

    let taxDeducted = 0;

    if (taxableIncome <= 18200) {
        taxDeducted = 0;
    } else if (taxableIncome <= 45000) {
        taxDeducted = (taxableIncome - 18200) * 0.16;
    } else if (taxableIncome <= 135000) {
        taxDeducted = 4288 + (taxableIncome - 45000) * 0.30;
    } else if (taxableIncome <= 190000) {
        taxDeducted = 31288 + (taxableIncome - 135000) * 0.37;
    } else {
        taxDeducted = 51638 + (taxableIncome - 190000) * 0.45;
    }

    let superAmount = grossPay * (superRate / 100);
    let netPay = grossPay - taxDeducted;
    let taxReturn = hasExpenses ? expenses * 0.30 : 0;

    document.getElementById("grossPay").textContent = grossPay.toFixed(2);
    document.getElementById("taxDeducted").textContent = taxDeducted.toFixed(2);
    document.getElementById("superAmount").textContent = superAmount.toFixed(2);
    document.getElementById("netPay").textContent = netPay.toFixed(2);
    document.getElementById("taxReturn").textContent = taxReturn.toFixed(2);
}

function resetCalculator() {
    location.reload();
}