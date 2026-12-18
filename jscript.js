const container = document.querySelector('#container');
for (let i = 0; i < 16; i++){
    const newDiv = document.createElement('div');
    newDiv.classList.add('newDiv');
    // newDiv.textContent = i;
    newDiv.addEventListener('mouseenter', () => {
    newDiv.style.backgroundColor = 'red';
    });
    newDiv.addEventListener('mouseout',() =>{
    newDiv.style.backgroundColor = 'white';    
    });
    container.appendChild(newDiv);
}