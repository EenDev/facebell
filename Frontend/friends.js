function setupImageUpload() {
    document.getElementById('fileInput').addEventListener('change', function () {
        var file = this.files[0];
        if (file) {
            var reader = new FileReader();
            reader.onload = function (e) {
                var imagePreview = document.getElementById('imagePreview');
                imagePreview.innerHTML = '<img src="' + e.target.result + '" alt="Image Preview">';
            };
            reader.readAsDataURL(file);
        }
        var a = document.getElementById('header1');
        a.style.marginTop = '0px';
    });
}

document.addEventListener("DOMContentLoaded", function () {
    setupImageUpload();
});