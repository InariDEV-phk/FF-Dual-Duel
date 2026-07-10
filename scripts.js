

let playerCard = null
let enemyCard = null

let playerHandCards = []
let enemyHandCards = []


let playerPoints = 0
let player2Points = 0
let player1HP = 8000
let player2HP = 8000
let turn = 0
let damage = 0
let message = ""

const bgm = document.querySelector("#minigame-theme")
bgm.volume = 0.15
const musicPlayer = document.getElementById("music-player")
const playMusic = () =>{
  if(bgm.paused){
    bgm.play();
    musicPlayer.innerText = "Pause Music";
  } else {
    bgm.pause();
    musicPlayer.innerText = "Play Music";
  }
}

const playerHP = document.getElementById("player-hp")
const enemyHP = document.getElementById("oponent-hp")
const playerScore = document.getElementById("player-score")
const enemyScore = document.getElementById("enemy-score")
const playButton = document.getElementById("play-button")
const fightDescription = document.getElementById("fight-description")
const battleResult = document.getElementById("battle-result")

const enemyCardDiv = document.getElementById("enemy-card-div")

const selectedCard = document.getElementById("selected-card")
const playerHand = document.getElementById("card-div")
playerHand.addEventListener("click", (event)=>{
  const card = event.target.closest(".card")
  
  
  if(card && playerHand.contains(card) && turn % 2 !== 0){
    const cardId = Number(card.dataset.id);
    playerCard = playerHandCards.find(card => card.id === cardId);
    selectedCard.innerText = playerCard.name

  }else if((card && playerHand.contains(card) && turn % 2 === 0)){
    const cardId = Number(card.dataset.id);
    enemyCard = playerHandCards.find(card => card.id === cardId);
    selectedCard.innerText = enemyCard.name
  }
  
})



const shuffleHand = () =>{
  playButton.disabled = false
  playerCard = ""
  enemyCard = ""
  selectedCard.innerText = ""

  player1HP = 8000
  player2HP = 8000

  playButton.style.display = "block"
  playerHP.innerHTML = `Player HP:${player1HP}`
  enemyHP.innerHTML = `Opponent HP:${player2HP}`
  playerScore.innerHTML = `Score:${playerPoints}`
  enemyScore.innerHTML = `Score:${player2Points}`
  fightDescription. innerText = ""
  battleResult.innerText = ""

  enemyHand()
  turnOrder()


  
  playerHand.innerHTML = ""
  const shuffledHand = [...cardList]

for (let i = shuffledHand.length - 1; i > 0; i--) {
  const playableHand = Math.floor(Math.random() * (i + 1));
  [shuffledHand[i], shuffledHand[playableHand]] = [shuffledHand[playableHand], shuffledHand[i]]
  
}

playerHandCards = shuffledHand.slice(0,5)
playerHandCards.forEach(card => {
    playerHand.innerHTML += 
  `
  <div class="card" data-id="${card.id}">
            <p class="card-desc">${card.name}</p>
            <p class="card-desc">ATK:${card.atk}</p>
            <p class="card-desc">DEF:${card.def}</p>
            <p class="card-desc">${card.command}</p>
            <img src="${card.img}" class="character">

        </div>
  
  `
  });
}

function enemyHand(){
  const shuffledHand = [...cardList]
  enemyCardDiv.innerHTML = ""

  for (let i = shuffledHand.length - 1; i > 0; i--) {
    const enemyPlayableHand = Math.floor(Math.random()* (i + 1));
    [shuffledHand[i], shuffledHand[enemyPlayableHand]] = [shuffledHand[enemyPlayableHand], shuffledHand[i]]
  }
  enemyHandCards = shuffledHand.splice(0,5)
  enemyHandCards.forEach(card =>{
    enemyCardDiv.innerHTML +=
    `
    <div class="enemy-card" data-id="${card.id}">
            <p class="card-desc">${card.name}</p>
            <p class="card-desc">ATK:${card.atk}</p>
            <p class="card-desc">DEF:${card.def}</p>
            <p class="card-desc">${card.command}</p>
            <img src="${card.img}" class="enemy-character">

        </div>
    `
  })
  console.log("Enemy hand:", enemyHandCards)
}

function enemyPlay(){
  if (enemyHandCards.length === 0) {
    console.error("Mão do inimigo vazia!");
    return null;
  }
  const randomIndex = Math.floor(Math.random() * enemyHandCards.length);
  console.log(enemyHandCards[randomIndex])
  enemyCard = enemyHandCards[randomIndex];
  enemyHandCards.splice(randomIndex, 1);
}

function enemyTurn(){
  const randomIndex = Math.floor(Math.random() * enemyHandCards.length);
  console.log(enemyHandCards[randomIndex])
  playerCard = enemyHandCards[randomIndex];
  enemyHandCards.splice(randomIndex, 1);
}

const turnCount = document.getElementById("turn-order")
const turnOrder = () =>{
  if(turn <= 0){
    turnCount.innerHTML=`Select your card!`
    turn = Math.floor(Math.random() * 2)
  } 
  
    if(turn % 2 !== 0){
    turnCount.innerHTML = `Player preemptive strike!`
    playButton.innerText = "Player Attack Turn"
  } else {
    turnCount.innerHTML = `Enemy preemptive strike!`
    playButton.innerText = "Player Defense Turn"
  }
}

function turnMessage(){
  if(turn % 2 !== 0){
    turnCount.innerHTML = `Player Attack!`
    playButton.innerText = "Player Defense Turn"
  } else {
    turnCount.innerHTML = `Enemy Attack!`
    playButton.innerText = "Player Attack Turn"
  }
}





const playerDamageCalculation = () =>{
  
  
  if(playerCard.type === "double"){
    damage = (playerCard.atk - enemyCard.def) * 2 
  }else if(playerCard.type === "magic" && enemyCard.type === "magic"){
    damage = playerCard.atk - enemyCard.atk
  }else if( playerCard.type === "magic"){
    damage = playerCard.atk
  }else {
    damage = playerCard.atk - enemyCard.def
  }

  
  if(damage < 0 && turn % 2 !== 0){
    player2HP += damage
  } else if (damage < 0 && turn % 2 === 0){
    player1HP += damage
  } else if(turn % 2 !== 0){
    player1HP -= damage
  } else if ( turn % 2 === 0){
    player2HP -= damage
  } 

  console.log(player1HP)
  console.log(player2HP)

}


function winningCheck(){
  if(player1HP <= 0){
    battleResult.innerText = "You lose... try again?"
    player2Points += 1
    enemyScore.innerHTML = `Score:${player2Points}`
    playButton.disabled = true
    
  } else if(player2HP <= 0){
    battleResult.innerText = "You win! Play again?"
    playerPoints += 1
    playerScore.innerHTML = `Score:${playerPoints}`
    playButton.disabled = true
    
  } else if (playerHandCards.length === 0 && player1HP < player2HP){
    battleResult.innerText = "You lose... Try again!"
    enemyScore.innerHTML = `Score:${player2Points}`
    player2Points += 1
  } else if (playerHandCards.length === 0 && player1HP > player2HP){
    battleResult.innerText = "You win! Play again?"
    playerPoints += 1
    playerScore.innerHTML = `Score:${playerPoints}`
  }
}

const fightMessage = () =>{
  if (playerCard.type === "single" && playerCard.atk > enemyCard.def) {
    fightDescription.innerHTML = `
    <div id="battle-images">
        <img src="${enemyCard.img}" class="e-battle-character">
        <img src="${playerCard.img}" class="battle-character">
    </div>
    <p>${enemyCard.name} vs ${playerCard.name}</p>
    <p>${playerCard.name}'s ${playerCard.command}!</p>
    <p>It dealt ${damage} damage!</p>
    `
  } else if (playerCard.type === "double" && playerCard.atk > enemyCard.def) {
    fightDescription.innerHTML = `
    <div id="battle-images">
        <img src="${enemyCard.img}" class="e-battle-character">
        <img src="${playerCard.img}" class="battle-character">
    </div>
    <p>${enemyCard.name} vs ${playerCard.name}</p>
    <p>${playerCard.name}'s ${playerCard.command}!</p>
    <p>It dealt ${damage} damage!</p>`
  } else {
    fightDescription.innerHTML = `
    <div id="battle-images">
        <img src="${enemyCard.img}" class="e-battle-character">
        <img src="${playerCard.img}" class="battle-character">
    </div>
    <p>${enemyCard.name} vs ${playerCard.name}</p>
    <p>${playerCard.name}'s ${playerCard.command}!</p> 
    <p>But ${enemyCard.name} blocked it!</p>`
  }
  
  if (playerCard.type === "single" && playerCard.atk < enemyCard.def) {
    fightDescription.innerHTML = `
    <div id="battle-images">
        <img src="${enemyCard.img}" class="e-battle-character">
        <img src="${playerCard.img}" class="battle-character">
    </div>
    <p>${enemyCard.name} vs ${playerCard.name}</p>
    <p>${playerCard.name}'s ${playerCard.command}! But ${enemyCard.name}'s defense is too high!</p> 
    <p>It returned ${Math.abs(damage)} damage!</p>`
  } else if (playerCard.type === "double" && playerCard.atk < enemyCard.def) {
    fightDescription.innerHTML = `
    <div id="battle-images">
        <img src="${enemyCard.img}" class="e-battle-character">
        <img src="${playerCard.img}" class="battle-character">
    </div>
    <p>${enemyCard.name} vs ${playerCard.name}</p>
    <p>${playerCard.name}'s ${playerCard.command}! But ${enemyCard.name}'s defense is too high!</p>
    <p>It returned ${Math.abs(damage)} damage!</p>`
  }

  if(playerCard.type === "magic" && enemyCard.type === "magic"){
    if(playerCard.atk < enemyCard.atk){
      fightDescription.innerHTML = `
    <div id="battle-images">
        <img src="${enemyCard.img}" class="e-battle-character">
        <img src="${playerCard.img}" class="battle-character">
    </div>
    <p>${enemyCard.name} vs ${playerCard.name}</p>
    <p>${playerCard.name}'s ${playerCard.command} against ${enemyCard.name}'s ${enemyCard.command}!</p>
    <p>But ${enemyCard.name}'s magic is too powerful! It returned ${Math.abs(damage)} damage!</p>`
    }
    else{
    fightDescription.innerHTML = `
    <div id="battle-images">
        <img src="${enemyCard.img}" class="e-battle-character">
        <img src="${playerCard.img}" class="battle-character">
    </div>
    <p>${enemyCard.name} vs ${playerCard.name}</p>
    <p>${playerCard.name}'s ${playerCard.command} against ${enemyCard.name}'s ${enemyCard.command}!</p>
    <p>It dealt ${damage} damage!</p>`
    }
  } else if(playerCard.type === "magic"){
    fightDescription.innerHTML = `
    <div id="battle-images">
        <img src="${enemyCard.img}" class="e-battle-character">
        <img src="${playerCard.img}" class="battle-character">
    </div>
    <p>${enemyCard.name} vs ${playerCard.name}</p>
    <p>${playerCard.name}'s ${playerCard.command}!</p>
    <p>It dealt ${playerCard.atk} piercing damage!!</p>`
  }
  
}

const fightMessage2 = () =>{
  if (playerCard.type === "single" && playerCard.atk > enemyCard.def) {
    fightDescription.innerHTML = `
    <div id="battle-images">
        <img src="${playerCard.img}" class="e-battle-character">
        <img src="${enemyCard.img}" class="battle-character">
    </div>
    <p>${playerCard.name} vs ${enemyCard.name}</p>
    <p>${playerCard.name}'s ${playerCard.command}!</p>
    <p>It dealt ${damage} damage!</p>
    `
  } else if (playerCard.type === "double" && playerCard.atk > enemyCard.def) {
    fightDescription.innerHTML = `
    <div id="battle-images">
        <img src="${playerCard.img}" class="e-battle-character">
        <img src="${enemyCard.img}" class="battle-character">
    </div>
    <p>${playerCard.name} vs ${enemyCard.name}</p>
    <p>${playerCard.name}'s ${playerCard.command}!</p>
    <p>It dealt ${damage} damage!</p>`
  } else {
    fightDescription.innerHTML = `
    <div id="battle-images">
        <img src="${playerCard.img}" class="e-battle-character">
        <img src="${enemyCard.img}" class="battle-character">
    </div>
    <p>${playerCard.name} vs ${enemyCard.name}</p>
    <p>${playerCard.name}'s ${playerCard.command}!</p> 
    <p>But ${enemyCard.name} blocked it!</p>`
  }
  
  if (playerCard.type === "single" && playerCard.atk < enemyCard.def) {
    fightDescription.innerHTML = `
    <div id="battle-images">
        <img src="${playerCard.img}" class="e-battle-character">
        <img src="${enemyCard.img}" class="battle-character">
    </div>
    <p>${playerCard.name} vs ${enemyCard.name}</p>
    <p>${playerCard.name}'s ${playerCard.command}! But ${enemyCard.name}'s defense is too high!</p> 
    <p>It returned ${Math.abs(damage)} damage!</p>`
  } else if (playerCard.type === "double" && playerCard.atk < enemyCard.def) {
    fightDescription.innerHTML = `
    <div id="battle-images">
        <img src="${playerCard.img}" class="e-battle-character">
        <img src="${enemyCard.img}" class="battle-character">
    </div>
    <p>${playerCard.name} vs ${enemyCard.name}</p>
    <p>${playerCard.name}'s ${playerCard.command}! But ${enemyCard.name}'s defense is too high!</p>
    <p>It returned ${Math.abs(damage)} damage!</p>`
  }

  if(playerCard.type === "magic" && enemyCard.type === "magic"){
    if(playerCard.atk < enemyCard.atk){
      fightDescription.innerHTML = `
    <div id="battle-images">
        <img src="${playerCard.img}" class="e-battle-character">
        <img src="${enemyCard.img}" class="battle-character">
    </div>
    <p>${enemyCard.name} vs ${playerCard.name}</p>
    <p>${playerCard.name}'s ${playerCard.command} against ${enemyCard.name}'s ${enemyCard.command}!</p>
    <p>But ${enemyCard.name}'s magic is too powerful! It returned ${Math.abs(damage)} damage!</p>`
    }
    else{
    fightDescription.innerHTML = `
    <div id="battle-images">
        <img src="${playerCard.img}" class="e-battle-character">
        <img src="${enemyCard.img}" class="battle-character">
    </div>
    <p>${enemyCard.name} vs ${playerCard.name}</p>
    <p>${playerCard.name}'s ${playerCard.command} against ${enemyCard.name}'s ${enemyCard.command}!</p>
    <p>It dealt ${damage} damage!</p>`
    }
  } else if(playerCard.type === "magic"){
    fightDescription.innerHTML = `
    <div id="battle-images">
        <img src="${playerCard.img}" class="e-battle-character">
        <img src="${enemyCard.img}" class="battle-character">
    </div>
    <p>${enemyCard.name} vs ${playerCard.name}</p>
    <p>${playerCard.name}'s ${playerCard.command}!</p>
    <p>It dealt ${playerCard.atk} piercing damage!!</p>`
  }
  
}

const play = () => {

  if(turn % 2 === 0){
    if (!enemyCard) {
    alert ("Select a card first!");
    return;
  }

    turnMessage()
    turn += 1
    enemyTurn()
    playerDamageCalculation()
    fightMessage2()

    const cardOnPlay = playerHand.querySelector(`.card[data-id="${enemyCard.id}"]`)
    if (cardOnPlay) {
    cardOnPlay.classList.add("active");
  }

  const enemyOnPlay = enemyCardDiv.querySelector(`.enemy-card[data-id="${playerCard.id}"]`)
    if (enemyOnPlay) {
    enemyOnPlay.classList.add("active");
  }

  playerHandCards = playerHandCards.filter(card => card.id !== enemyCard.id);
  playerCard = null;
  enemyCard = null;

  if(player1HP < 0){
    player1HP = 0
  }

  if(player2HP < 0){
    player2HP = 0
  }


  fightDescription.innerHTML += `<p>${message}</p>`
  playerHP.innerHTML = `Player HP:${player1HP}`
  enemyHP.innerHTML = `Opponent HP:${player2HP}`
  selectedCard.innerText = ""
  winningCheck()

  console.log(message)

  
  } else if (turn % 2 !==0){
    if (!playerCard) {
    alert ("Select a card first!");
    return;
  }

  turnMessage()
  turn += 1
  enemyPlay()
  playerDamageCalculation()
  fightMessage()
  
  const cardOnPlay = playerHand.querySelector(`.card[data-id="${playerCard.id}"]`)
    if (cardOnPlay) {
    cardOnPlay.classList.add("active");
  }

  const enemyOnPlay = enemyCardDiv.querySelector(`.enemy-card[data-id="${enemyCard.id}"]`)
    if (enemyOnPlay) {
    enemyOnPlay.classList.add("active");
  }
  
  playerHandCards = playerHandCards.filter(card => card.id !== playerCard.id);
  playerCard = null;
  enemyCard = null;

  if(player1HP < 0){
    player1HP = 0
  }

  if(player2HP < 0){
    player2HP = 0
  }


  fightDescription.innerHTML += `<p>${message}</p>`
  playerHP.innerHTML = `Player HP:${player1HP}`
  enemyHP.innerHTML = `Opponent HP:${player2HP}`
  selectedCard.innerText = ""
  winningCheck()

  console.log(message)

  }

}





/*
function playerSelect(){
  
  const playerCardSelect = cardList[Math.floor(Math.random() * cardList.length)]
  playerCard = playerCardSelect

}

cardList.forEach(card => {
    playerHand.innerHTML += 
  `
  <div class="card">
            <p class="card-desc">${card.name}</p>
            <p class="card-desc">${card.atk}</p>
            <p class="card-desc">${card.def}</p>
            <p class="card-desc">${card.command}</p>

        </div>
  
  `
  });
  */
