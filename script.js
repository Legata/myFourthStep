'use strict';

const btn = document.getElementById('btn');
const textInput = document.getElementById('text');
const square = document.getElementById('square');
const circle = document.getElementById('circle');
const eBtn = document.getElementById('e_btn');
const rangeInput = document.getElementById('range');
const rangeSpan = document.getElementById('range-span');

btn.addEventListener('click', function () {
    const color = textInput.value.trim();
    if (color === '') return;
    square.style.backgroundColor = color;
    circle.style.color = color;
});

eBtn.addEventListener('click', function () {
    square.style.display = 'none';
});

rangeInput.addEventListener('input', function () {
    const value = parseInt(this.value, 10);

    rangeSpan.textContent = value + '%';

    const computed = window.getComputedStyle(square);
    const originalWidth = parseFloat(computed.width);
    const originalHeight = parseFloat(computed.height);

    const newWidth = (originalWidth * value) / 100;
    const newHeight = (originalHeight * value) / 100;

    square.style.width = newWidth + 'px';
    square.style.height = newHeight + 'px';
});