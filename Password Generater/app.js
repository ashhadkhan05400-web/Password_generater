function logic() {
    var password = "hdgft36cghd5#@$%!te7635@#$!FC^6yf787xyx77ujhd8b";
    var word = "";

    for (let i = 0; i < 14; i++) {
        let index = Math.floor(Math.random() * password.length);
        word += password[        index];
    }

    document.getElementById("output").innerText = word;
}
