let loadLevels = () => {
  fetch('https://openapi.programming-hero.com/api/levels/all')
    .then(res => res.json())
    .then(data => displayLevels(data.data));
};

loadLevels();

let displayLevels = levels => {
  let levelContainer = document.getElementById('lesson-container');
  levelContainer.innerHTML = '';
  levels.forEach(level => {
    let lvlButton = document.createElement('div');
    lvlButton.innerHTML = `
      <button id="level-btn-${level.level_no}" onclick="lessonBtn(${level.level_no})" class="btn btn-outline btn-primary text-sm font-semibold poppins flex gap-[5.5px] level-btn-cls"><i class="fa-solid fa-book-open"></i> Lesson -${level.level_no}</button>
     `;

    levelContainer.appendChild(lvlButton);
  });
};

let lessonBtn = id => {
  loadingLoad(true);
  fetch(`https://openapi.programming-hero.com/api/level/${id}`)
    .then(res => res.json())
    .then(data => {
      displayLesson(data.data);
      let levelBtnCls = document.querySelectorAll('.level-btn-cls');
      levelBtnCls.forEach(i => i.classList.remove('active'));

      let levelBtn = document.getElementById(`level-btn-${id}`);
      levelBtn.classList.add('active');
    });
};

function pronounceWord(word) {
  const utterance = new SpeechSynthesisUtterance(word);
  utterance.lang = 'en-EN'; // English
  window.speechSynthesis.speak(utterance);
}

let displayLesson = lessons => {
  let lessonDataContainer = document.getElementById('lesson-data-container');
  lessonDataContainer.innerHTML = '';
  if (lessons.length === 0) {
    let lessonCard = document.createElement('div');
    lessonCard.classList.add(
      'col-span-full',
      'py-[34px]',
      'text-center',
      'space-y-3',
      'flex',
      'flex-col',
      'justify-center',
      'items-center'
    );
    lessonCard.innerHTML = `
      <img class="w-[96px] h-[96px]" src="./assets/alert-error.png" alt="">
      <p class="text-sm text-[#79716B] font-normal hind">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</p>
      <h3 class="font-medium text-[35px] text-[#292524] hind">নেক্সট Lesson এ যান</h3>
     `;
    lessonDataContainer.appendChild(lessonCard);
    loadingLoad(false);
  }

  lessons.forEach(lesson => {
    let lessonCard = document.createElement('div');
    lessonCard.classList.add(
      'p-[56px]',
      'bg-[#FFFFFF]',
      'rounded-xl',
      'shadow-md'
    );
    lessonCard.innerHTML = `
      <div class="text-center space-y-6">
         <h3 class="poppins font-bold text-[32px] text-[#000000]">${
           lesson.word
             ? lesson.word
             : '<span class="text-red-500">শব্দ নাই</span>'
         }</h3>
         <p class="poppins font-medium text-[20px] text-[#000000]">Meaning /Pronounciation</p>
         <h3 class="hind font-semibold text-[24px] text-[#000000]">"${
           lesson.meaning
             ? lesson.meaning
             : '<span class="text-red-500">অর্থ নাই</span>'
         } / ${
      lesson.pronunciation
        ? lesson.pronunciation
        : '<span class="text-red-500">প্রনাওউন নাই</span>'
    }"</h3>
      </div>
      <div class="flex justify-between mt-[56px]">
         <div onclick="wordDetailsData(${
           lesson.id
         })" class="w-[56px] h-[56px] py-4 bg-[#1A91FF10] rounded-lg cursor-pointer">
            <i class="fa-solid fa-circle-info text-2xl text-[#374957]"></i>
         </div>
         <div onclick="pronounceWord('${
           lesson.word
         }')" class="w-[56px] h-[56px] py-4 bg-[#1A91FF10] rounded-lg cursor-pointer">
            <i class="fa-solid fa-volume-high text-2xl text-[#374957]"></i>
         </div>

      </div>
     `;

    lessonDataContainer.appendChild(lessonCard);
    loadingLoad(false);
  });
};

let loadingLoad = status => {
  let loading = document.getElementById('loading');
  let lessonDataContainer = document.getElementById('lesson-data-container');

  if (status) {
    loading.classList.remove('hidden');
    lessonDataContainer.classList.add('hidden');
  } else {
    lessonDataContainer.classList.remove('hidden');
    loading.classList.add('hidden');
  }
};

let wordDetailsData = async id => {
  let response = await fetch(
    `https://openapi.programming-hero.com/api/word/${id}`
  );
  let data = await response.json();
  displayDetails(data.data);
  // loadingPopup(false);
};

let displayDetails = wordDetails => {
  my_modal_5.showModal();

  let detailsBody = document.getElementById('details-body');
  detailsBody.innerHTML = '';

  let details = document.createElement('div');
  details.classList.add('space-y-8');
  details.innerHTML = `
  <h3 class="text-[36px] font-semibold text-black poppins">${
    wordDetails.word
  } (<i
      class="fa-solid fa-microphone-lines"></i>
      :${wordDetails.pronunciation})</h3>
   <div class="space-y-[10px]">
   <h4 class="text-[24px] font-semibold text-black poppins">Meaning</h4>
   <p class="text-[24px] font-medium text-black hind">${wordDetails.meaning}</p>
    </div>
    <div class="space-y-[10px]">
    <h4 class="text-[24px] font-semibold text-black poppins">Example</h4>
    <p class="text-[24px] font-normal text-black poppins">${
      wordDetails.sentence
    }</p>
    </div>
    <div class="space-y-[10px]">
    <h4 class="text-[24px] font-medium text-black hind">সমার্থক শব্দ গুলো</h4>
    <div class="flex gap-3">
    ${wordDetails.synonyms
      .map(i => {
        return `<button class="py-[6px] px-5 bg-[#EDF7FF] poppins font-normal text-xl text-black rounded-lg">
        ${i}
        </button>`;
      })
      .join('')}
      </div>
      </div>
      `;

  detailsBody.appendChild(details);
};

// Search functionality
document.getElementById('search-btn').addEventListener('click', () => {
  loadingLoad(true);
  let searchInput = document.getElementById('search-input');
  let searchValue = searchInput.value.toLowerCase();

  fetch('https://openapi.programming-hero.com/api/words/all')
    .then(res => res.json())
    .then(data => {
      let dataList = data.data;
      let filterSearch = dataList.filter(i =>
        i.word.toLowerCase().includes(searchValue)
      );
      if (filterSearch.length === 0) {
        no_search.showModal();
        loadingLoad(false);
        return;
      }
      displayLesson(filterSearch);
      loadingLoad(false);
    });

  searchInput.value = '';
});
