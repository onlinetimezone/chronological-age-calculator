// Exact Age Calculation Algorithm
function calculateExactAge(birthDateStr, targetDateStr = null) {
    let birth = new Date(birthDateStr);
    let target = targetDateStr ? new Date(targetDateStr) : new Date();

    let years = target.getFullYear() - birth.getFullYear();
    let months = target.getMonth() - birth.getMonth();
    let days = target.getDate() - birth.getDate();

    if (days < 0) {
        months--;
        let tempDate = new Date(target.getFullYear(), target.getMonth(), 0);
        days += tempDate.getDate();
    }
    if (months < 0) {
        years--;
        months += 12;
    }

    return { years, months, days };
}