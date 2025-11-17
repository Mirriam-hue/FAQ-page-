
const boxes = document.querySelectorAll('.box');

boxes.forEach(box => {
  box.addEventListener('click', () => {
    let page = box.getAttribute('data-page'); // e.g., "billing"
    window.location.href = page + ".html";   // navigates to billing.html
  });
});
