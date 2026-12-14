const helloButton = document.querySelector('#hello-button');
const message = document.querySelector('#message');
const year = document.querySelector('#year');

year.textContent = `· ${new Date().getFullYear()}`;

helloButton.addEventListener('click', () => {
  message.textContent = 'ขอบคุณที่แวะมานะ! ขอให้วันนี้เป็นวันที่ดี ✨';
});
