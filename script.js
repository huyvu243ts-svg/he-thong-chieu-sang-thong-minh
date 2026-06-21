// Kết nối đến Broker HiveMQ
const client = mqtt.connect('wss://broker.hivemq.com:8884/mqtt');

client.on('connect', () => {
    console.log("Đã kết nối MQTT thành công!");
    // Đăng ký các Topic mới theo code ESP32
    client.subscribe('vuvanhuy/hethong/anhsang');
    client.subscribe('vuvanhuy/hethong/trangthai');
});

client.on('message', (topic, message) => {
    const payload = message.toString();
    console.log(`Nhận dữ liệu từ [${topic}]: ${payload}`);

    // Xử lý dữ liệu cảm biến ánh sáng
    if (topic === 'vuvanhuy/hethong/anhsang') {
        const tempElement = document.getElementById('temp');
        if (tempElement) {
            tempElement.innerText = payload + " %";
            tempElement.style.color = (payload === "100.0") ? "#dfa500" : "#555555";
        }
    }

    // Xử lý trạng thái đèn
    if (topic === 'vuvanhuy/hethong/trangthai') {
        const statusElement = document.getElementById('status');
        if (statusElement) {
            statusElement.innerText = payload;
            statusElement.style.color = (payload === "ON") ? "#2ecc71" : "#e74c3c";
        }
    }
});

// Gửi lệnh điều khiển
document.getElementById('btnOn').onclick = () => {
    client.publish('vuvanhuy/hethong/dieukhien', '1');
};
document.getElementById('btnOff').onclick = () => {
    client.publish('vuvanhuy/hethong/dieukhien', '0');
};