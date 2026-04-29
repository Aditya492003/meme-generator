async function generateMeme(){
    const topText = document.getElementById("topText").value;
    const bottomText = document.getElementById("bottomText").value;
    const extraText = document.getElementById("extraText").value;
    const template_id = document.getElementById("template").value;
    const memeImage = document.getElementById("memeImage");
    const downloadBtn = document.getElementById("downloadBtn");

    const url = `https://api.imgflip.com/caption_image`;
    const username = "AdityaChavan8279";
    const password = "tsjx5801";

    const formData = new URLSearchParams();
    formData.append("template_id", template_id);
    formData.append("username", username);
    formData.append("password", password);
    formData.append("text0", topText);
    formData.append("text1", bottomText);
  

    try {
        const response = await fetch(url, {
            method: "POST",
            body: formData
        });
        const data = await response.json();

        if (data.success) {
            memeImage.src = data.data.url;
            downloadBtn.href = data.data.url;
        } else {
            alert("Error: " + data.error_message);
        }
    } catch (error) {
        alert("Something went wrong");
    }
}
