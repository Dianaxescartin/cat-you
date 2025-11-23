const catName = document.getElementById('cat-name-input');
const labelFood = document.getElementById('label-food');
const litterBox = document.getElementById('label-litter-box');
const playing = document.getElementById('label-playing');
const applyNameButton = document.getElementById('apply-name-button');


applyNameButton.addEventListener('click', () => {
    if (catName.value === '') {
        alert(`Please enter your cat's name.`);
        return;
    }
    labelFood.innerText = `Feed ${catName.value}`;
    litterBox.innerText = `Clean ${catName.value}'s litter box`;
    playing.innerText = `Play with ${catName.value}`;
});

const checkbox = document.getElementsByClassName('checkbox');
for (let i = 0; i < checkbox.length; i++) {
    checkbox[i].addEventListener('click', () => {
        if (catName.value === '') {
            alert(`Please enter your cat's name first.`);
            checkbox[i].checked = false;
            return;
        }
    });
}