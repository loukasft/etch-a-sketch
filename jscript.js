const container = document.querySelector('#container');
const input = prompt("Enter the number of boxes per row/column (e.g., 4 for a 4x4 grid):", "4");
    const size = parseInt(input);
    const totalDivs = size * size;
    const boxWidthPercent = 100 / size;
for (let i = 0; i < totalDivs; i++){
    const newDiv = document.createElement('div');
    newDiv.classList.add('newDiv');
    newDiv.style.flex = `0 0 ${boxWidthPercent}%`;
    // newDiv.textContent = boxWidthPercent;
    newDiv.addEventListener('mouseenter', () => {
    newDiv.style.backgroundColor = 'red';
    });
    newDiv.addEventListener('mouseout',() =>{
    newDiv.style.backgroundColor = 'white';    
    });
    container.appendChild(newDiv);
}