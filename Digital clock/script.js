function updateClock() {
  let now = new Date();
  let hours = now.getHours();
  let minutes = now.getMinutes();
  let seconds = now.getSeconds();
  let session = "AM";

  if (hours == 0) {
    hours = 12;
  } else if (hours >= 12) {
    if (hours > 12) hours -= 12;
    session = "PM";
  }

  hours = hours < 10 ? "0" + hours : hours;
  minutes = minutes < 10 ? "0" + minutes : minutes;
  seconds = seconds < 10 ? "0" + seconds : seconds;

  let time = `${hours}:${minutes}:${seconds} ${session}`;
  document.getElementById("clock").innerText = time;

  setTimeout(updateClock, 1000);
}

updateClock();
