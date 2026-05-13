function updateDate() {
    const now = new Date();
    
    const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

    document.getElementById('day-name').textContent = dayNames[now.getDay()];
    document.getElementById('date-num').textContent = now.getDate();
    document.getElementById('month').textContent = monthNames[now.getMonth()];
    document.getElementById('year').textContent = now.getFullYear();
    document.getElementById('current-time').textContent = now.toLocaleTimeString();
}

setInterval(updateDate, 1000);
updateDate();
