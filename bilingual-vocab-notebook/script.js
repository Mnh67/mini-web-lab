const form = document.getElementById('vocab-form');
const vocabList = document.getElementById('vocab-list');
const searchInput = document.getElementById('search');
const filterSelect = document.getElementById('filter-category');

// Đọc dữ liệu từ localStorage (nếu chưa có thì dùng 2 từ mẫu)
let vocabData = JSON.parse(localStorage.getItem('myVocab')) || [
  {
    id: 1,
    word: '坚持',
    phonetic: 'jiānchí',
    meaning: 'Kiên trì, bền bỉ',
    category: 'HSK 4',
    example: '只要坚持下去，就一定能成功。'
  },
  {
    id: 2,
    word: 'consistent',
    phonetic: '/kənˈsɪstənt/',
    meaning: 'Nhất quán, đều đặn',
    category: 'IELTS',
    example: 'Consistent practice improves fluency.'
  }
];

function saveData() {
  localStorage.setItem('myVocab', JSON.stringify(vocabData));
}

function renderVocab() {
  const keyword = searchInput.value.toLowerCase().trim();
  const selectedCategory = filterSelect.value;

  const filtered = vocabData.filter(item => {
    const matchCategory = selectedCategory === 'ALL' || item.category === selectedCategory;
    const matchKeyword =
      item.word.toLowerCase().includes(keyword) ||
      item.meaning.toLowerCase().includes(keyword);
    return matchCategory && matchKeyword;
  });

  vocabList.innerHTML = '';

  filtered.forEach(item => {
    const card = document.createElement('div');
    card.className = 'flashcard';
    card.innerHTML = `
      <div class="flashcard-inner">
        <div class="flashcard-front">
          <span class="badge">${item.category}</span>
          <button class="delete-btn" data-id="${item.id}" title="Xóa">✕</button>
          <div class="word-title">${item.word}</div>
          <div class="phonetic">${item.phonetic || ''}</div>
        </div>
        <div class="flashcard-back">
          <div class="word-title">${item.meaning}</div>
          <div class="example">${item.example || 'Chưa có câu ví dụ'}</div>
        </div>
      </div>
    `;

    // Bấm vào thẻ để lật (trừ khi bấm nút Xóa)
    card.addEventListener('click', (e) => {
      if (e.target.classList.contains('delete-btn')) {
        e.stopPropagation();
        vocabData = vocabData.filter(v => v.id !== item.id);
        saveData();
        renderVocab();
        return;
      }
      card.classList.toggle('flipped');
    });

    vocabList.appendChild(card);
  });
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const newWord = {
    id: Date.now(),
    word: document.getElementById('word').value.trim(),
    phonetic: document.getElementById('phonetic').value.trim(),
    meaning: document.getElementById('meaning').value.trim(),
    category: document.getElementById('category').value,
    example: document.getElementById('example').value.trim()
  };

  vocabData.unshift(newWord);
  saveData();
  form.reset();
  renderVocab();
});

searchInput.addEventListener('input', renderVocab);
filterSelect.addEventListener('change', renderVocab);

renderVocab();