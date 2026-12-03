const target = new Date("January 14, 2027").getTime();

function updateCountdown(){
    const now = new Date().getTime();
    const diff = target -  now;

    document.getElementById("days").innerText = Math.floor(diff / (1000*60*60*24));
    document.getElementById("hours").innerText = Math.floor ((diff % (1000*60*60*24))/ (1000*60*60));
    document.getElementById("mins").innerText = Math.floor ((diff % (1000*60*60)) / (1000*60));
    document.getElementById("secs").innerText = Math.floor ((diff % (1000*60)) / (1000));

}

setInterval(updateCountdown, 1000);
updateCountdown();

document.getElementById("myForm").addEventListener("submit", function(e){
    e.preventDefault();

    const name = document.getElementById("name").value;
    document.getElementById("success").innerText = "Thank you " +name +"! You have successfully reserved your seat. See you in Abuja.";
    this.reset();
});