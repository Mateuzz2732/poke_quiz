const flash = document.getElementById("flash-effect");
const img = document.getElementById("pokemon-image");
const buttons = document.querySelectorAll(".btn-option");
const nextBtn = document.querySelector(".btn-next");

let correctName = "";

async function getPokemon(id) {
  const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
  return res.json();
}
async function loadPokemon() {
  img.classList.remove("reveal");
  img.style.filter = "brightness(0)"; 

  const randomId = Math.floor(Math.random() * 151) + 1;
  const pokemon = await getPokemon(randomId);
  img.src = pokemon.sprites.other["official-artwork"].front_default;
  correctName = pokemon.name;

  const options = [correctName];
  while (options.length < 3) {
    const random = Math.floor(Math.random() * 151) + 1;
    const randomPoke = await getPokemon(random);
    if (!options.includes(randomPoke.name)) {
      options.push(randomPoke.name);
    }
  }

  options.sort(() => Math.random() - 0.5);

  buttons.forEach((btn, i) => {
    btn.textContent = options[i];
    btn.disabled = false;
    btn.style.backgroundColor = "#ffffff";
    btn.onclick = () => checkAnswer(btn);
  });

  nextBtn.style.display = "none";
}

function checkAnswer(btn) {
  const isCorrect = btn.textContent === correctName;

  buttons.forEach((b) => (b.disabled = true));

  if (isCorrect) {
    img.classList.add("reveal");
    img.style.filter = "brightness(1)";
    btn.style.backgroundColor = "rgba(0,255,0,0.4)";

    flash.classList.add("active");
    setTimeout(() => flash.classList.remove("active"), 400);

  } else {
    btn.style.backgroundColor = "rgba(255,0,0,0.4)";

    buttons.forEach((b) => {
        if (b.textContent === correctName) {
            b.style.backgroundColor = "rgba(0,255,0,0.4)"; 
        }
    });
    img.classList.add("reveal");
    img.style.filter = "brightness(1)";
  }

  nextBtn.style.display = "block";
}
nextBtn.addEventListener("click", loadPokemon);

loadPokemon();
