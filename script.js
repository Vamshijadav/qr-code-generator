function generateQR() {
    let input = document.getElementById("text").value;
    let qrImage = document.getElementById("qrImage");
    let downloadBtn = document.getElementById("downloadBtn");

    if (input.trim() === "") {
        alert("Please enter some text!");
        return;
    }

    // Generate QR
    qrImage.src = "https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=" + input;

    downloadBtn.style.display = "block";
}

// Download QR Code
function downloadQR() {
    let img = document.getElementById("qrImage").src;

    let link = document.createElement("a");
    link.href = img;
    link.download = "qrcode.png";
    link.click();
}
