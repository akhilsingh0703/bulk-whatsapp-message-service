let isProcessing = false;
let messageCount = 0;
let startTime;
let timerInterval;
let progressInterval;

// Handle CSV upload and start
document.getElementById('startButton').addEventListener('click', function() {
    const fileInput = document.getElementById('csvUpload');
    if (!fileInput.files.length) {
        alert('Please select a CSV file first.');
        return;
    }

    // Simulate reading CSV (in real app, send to backend)
    const file = fileInput.files[0];
    console.log('Selected file:', file.name);

    // Start process
    startProcess();
});

function startProcess() {
    if (isProcessing) return;

    isProcessing = true;
    document.getElementById('startButton').disabled = true;
    document.getElementById('stopButton').style.display = 'inline-block';
    document.getElementById('loginSection').style.display = 'block';
    document.getElementById('processingStatus').textContent = 'Logging into WhatsApp...';

    // Simulate login (placeholder)
    setTimeout(() => {
        document.getElementById('qrPlaceholder').textContent = 'Logged in successfully!';
        document.getElementById('processingStatus').textContent = 'Sending messages...';
        startTimer();
        simulateProgress();
    }, 2000);
}

document.getElementById('stopButton').addEventListener('click', function() {
    stopProcess();
});

function stopProcess() {
    isProcessing = false;
    clearInterval(timerInterval);
    clearInterval(progressInterval);
    document.getElementById('processingStatus').textContent = 'Stopped';
    document.getElementById('startButton').disabled = false;
    document.getElementById('stopButton').style.display = 'none';
    document.getElementById('loginSection').style.display = 'none';
    alert('Processing stopped.');
}

function startTimer() {
    startTime = new Date();
    timerInterval = setInterval(updateTimer, 1000);
}

function updateTimer() {
    if (!startTime) return;
    const now = new Date();
    const elapsed = Math.floor((now - startTime) / 1000);
    const hours = Math.floor(elapsed / 3600).toString().padStart(2, '0');
    const minutes = Math.floor((elapsed % 3600) / 60).toString().padStart(2, '0');
    const seconds = (elapsed % 60).toString().padStart(2, '0');
    document.getElementById('currentTime').textContent = `${hours}:${minutes}:${seconds}`;
}

function simulateProgress() {
    const totalMessages = 10; // Simulate 10 messages
    progressInterval = setInterval(() => {
        if (!isProcessing) return;

        messageCount++;
        updateMessageCount(messageCount);

        const phone = `+123456789${messageCount}`;
        const timeSent = new Date().toLocaleTimeString();
        addMessageDetail(`${messageCount}: Sent to ${phone} at ${timeSent}`);

        if (messageCount >= totalMessages) {
            document.getElementById('processingStatus').textContent = 'Completed';
            setTimeout(stopProcess, 2000);
        }
    }, 3000); // Simulate 3s per message
}

function updateMessageCount(count) {
    document.getElementById('messageCount').textContent = count;
}

function addMessageDetail(detail) {
    const list = document.getElementById('messageList');
    const li = document.createElement('li');
    li.textContent = detail;
    list.appendChild(li);
    list.scrollTop = list.scrollHeight;
}
