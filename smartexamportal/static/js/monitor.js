const video = document.getElementById('video');
const warning = document.getElementById('warning');

if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
    navigator.mediaDevices.getUserMedia({ video: true })
        .then(function (stream) {
            if (video) {
                video.srcObject = stream;
            }
        })
        .catch(function () {
            alert('Camera access denied');
        });
} else {
    alert('getUserMedia is not supported in your browser.');
}

document.addEventListener('visibilitychange', function () {
    if (document.hidden && warning) {
        warning.innerHTML = 'Warning: Tab Switching Detected!';
        alert('Violation Detected');
    }
});
