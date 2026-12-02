function updateCalendar() {
    const now = new Date();
    const day = now.getDate();
    const monthNames = ["January", "February", "March", "April", "May",
        "June", "July", "August", "September", "October", "November", "December"];
    
    const month = monthNames[now.getMonth()];

    const weekdays = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const dayname = weekdays[now.getDay()];

    document.getElementById('day').textContent = day;
    document.getElementById('month').textContent = month;
    document.getElementById('weekday').textContent = dayname;


}
function enterquote() { 
     const nameInput = document.getElementById("quote");
      const quote = nameInput.value;
}
updateCalendar();
enterquote();

function callEveryHour() {
    setInterval(updateCalendar, 1000 * 60 * 60);
    setInterval(enterquote, 1000 * 60);
}
callEveryHour();
