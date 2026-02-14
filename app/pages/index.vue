<script setup lang="ts">
const contentsData = [
  {
    img: "https://i.pinimg.com/736x/55/29/24/552924c5d913f43785c58e07371f8e53.jpg",
    text: "Лоскутова Анна, ты будешь моей Валентиной?💐",
  },
  {
    img: "https://preview.redd.it/does-anyone-have-a-picture-of-the-sad-hamster-meme-as-v0-mnnkv9ukgrwd1.png?width=1280&format=png&auto=webp&s=dc98be86c4278b733f59cc906630fade9d778b4f",
    text: "Ну, пожалуйста 🥺💔",
  },
  {
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSdIYNQndehvN2zE0ZtufbddpN9kIP7rJfLUA&s",
    text: "НЕ ПОСТУПАЙ ТАК СО МНОЙ 😭",
  },

  {
    img: "https://media.tenor.com/HYXVuDJDa0kAAAAM/kittykiss-little-kitty.gif",
    text: "❤️✨ УРАААААА, Я САМЫЫЙ СЧАТЛИВЫЙ ЧЕЛОВЕК НА ЗЕМЛЕ ✨❤️",
  },
];

const contentId = ref(0);

const currentData = computed(() => contentsData[contentId.value]);

function onYes() {
  contentId.value = contentsData.length - 1;
}

function onNo() {
  contentId.value += 1;
}
</script>

<template>
  <div class="w-full h-100vh main">
    <div class="palaroid">
      <img class="image" :src="currentData?.img" />

      <div class="bottom">
        <span class="text">{{ currentData?.text }}</span>

        <div class="buttons">
          <button
            v-if="contentId < 2"
            class="button declineButton"
            @click="onNo"
          >
            Нет
          </button>

          <button
            v-if="contentId < 3"
            class="button agreeButton"
            @click="onYes"
          >
            {{ contentId === 2 ? "Ну ладно" : "Да" }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<style>
.w-full {
  width: 100%;
}

.h-100vh {
  height: 100vh;
}

.main {
  background-image: url("/hearts.jpeg");
  background-repeat: no-repeat;
  background-size: cover;

  display: flex;
  justify-content: center;
  align-items: center;
}

.palaroid {
  display: flex;
  flex-direction: column;
  height: 500px;
  width: 450px;
  background-color: whitesmoke;
  padding: 20px;
  border-radius: 4px;
}

.image {
  display: flex;
  width: 100%;
  height: 300px;
  object-fit: fill;
  border-radius: 2px;
}

.text {
  display: block;
  width: 100%;
  font-size: 24px;
  text-align: center;
}

.bottom {
  display: flex;
  flex: 1;
  flex-grow: 1;
  flex-direction: column;
  justify-content: space-between;
  padding-top: 20px;
}

.buttons {
  width: 100%;

  display: flex;
  justify-content: space-between;
  gap: 16px;

  margin-top: 20px;
}

.button {
  width: 100%;
  padding: 10px 16px;
  border-radius: 16px;
  color: antiquewhite;
  font-size: 24px;

  transition: 0.1s ease-in-out;
}

.button:hover {
  transform: scale(1.05);
}

.button:active {
  transform: scale(0.95);
}

.agreeButton {
  background-color: rgb(102, 215, 102);
}

.declineButton {
  background-color: rgb(255, 68, 68);
}
</style>
