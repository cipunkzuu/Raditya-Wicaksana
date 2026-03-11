document.getElementById("waForm").addEventListener("submit", function(e){

e.preventDefault()

let nama = document.getElementById("nama").value
let pesan = document.getElementById("pesan").value

let nomor = "6281329727515"

let text = encodeURIComponent(
"Halo Cipunk Garage\n\nNama: " + nama + "\nPesan: " + pesan
)

window.open("https://wa.me/"+nomor+"?text="+text)

})