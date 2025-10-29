document.addEventListener('DOMContentLoaded', function() {
  restoreBooksOrder();
  changeBackgroundImage();
  fixBook3Title();
  removeAdvertisement();
  restoreChaptersOrder();
  addChapter8();
});

function restoreBooksOrder() {
  const booksContainer = document.querySelector('.books');
  const books = Array.from(booksContainer.children);
  
  const sortedBooks = [];
  
  for (let i = 1; i <= 6; i++) {
    let targetBook = null;
      
    books.forEach(book => {
      const title = book.querySelector('h2');
      if (title && title.textContent.includes(`Книга ${i}`)) {
          targetBook = book;
      }
    });
      
    if (!targetBook) {
      books.forEach(book => {
        const title = book.querySelector('h2');
        if (title) {
          const titleText = title.textContent.toLowerCase();
          if ((i === 1 && titleText.includes('типы')) ||
          (i === 2 && titleText.includes('область')) ||
          (i === 3 && (titleText.includes('this') || titleText.includes('прототип'))) ||
          (i === 4 && titleText.includes('асинхронность')) ||
          (i === 5 && titleText.includes('es6')) ||
          (i === 6 && titleText.includes('замыкания'))) {
            targetBook = book;
          }
        }
      });
      }
      if (targetBook) {
        sortedBooks.push(targetBook);
      }
  }
  
  if (sortedBooks.length !== 6) {
      sortedBooks.push(...books);
  }
  
  while (booksContainer.firstChild) {
      booksContainer.removeChild(booksContainer.firstChild);
  }
  
  sortedBooks.forEach(book => {
      const bookClone = book.cloneNode(true);
      booksContainer.appendChild(bookClone);
  });
}

function changeBackgroundImage() {
  const body = document.body;
  if (body) {
      body.style.backgroundImage = "url('./image/you-dont-know-js.jpg')";
      body.style.backgroundSize = "cover";
      body.style.backgroundPosition = "center";
  }
}

function fixBook3Title() {
  const book3 = document.querySelector('.book:nth-child(3)');
  if (book3) {
    const title = book3.querySelector('h2');
    if (title) {
        title.textContent = "Книга 3. this и Прототипы Объектов";
    }
  }
}

function removeAdvertisement() {
  const ads = document.querySelectorAll('.ad, [class*="advertisement"], [class*="реклама"], .adv');
  ads.forEach(ad => {
      ad.remove();
  });
}

function restoreChaptersOrder() {
  restoreBookChapters(2, ['Глава 1', 'Глава 2', 'Глава 3', 'Глава 4']);
  restoreBookChapters(5, ['Глава 1', 'Глава 2', 'Глава 3', 'Глава 4', 'Глава 5']);
}

function restoreBookChapters(bookNumber, correctChapters) {
  const book = document.querySelector(`.book:nth-child(${bookNumber})`);
  if (book) {
    const chapters = book.querySelectorAll('li');
    const chaptersContainer = book.querySelector('ul');
    
    if (chaptersContainer && chapters.length >= correctChapters.length) {
      chaptersContainer.innerHTML = '';
        
        correctChapters.forEach(chapterTitle => {
          const li = document.createElement('li');
          li.textContent = chapterTitle;
          chaptersContainer.appendChild(li);
        });
      console.log(`Порядок глав в книге ${bookNumber} восстановлен`);
    }
  }
}

function addChapter8() {
  const book6 = document.querySelector('.book:nth-child(6)');
  if (book6) {
    const chaptersList = book6.querySelector('ul');
    if (chaptersList) {
      const chapter8 = document.createElement('li');
      chapter8.textContent = 'Глава 8: За пределами ES6';
      
      const chapters = chaptersList.querySelectorAll('li');
      let chapter7 = null;
      
      chapters.forEach(chapter => {
        if (chapter.textContent.includes('Глава 7')) {
          chapter7 = chapter;
        }
      });
            
    if (chapter7) {
      chapter7.insertAdjacentElement('afterend', chapter8);
    } else {
        chaptersList.appendChild(chapter8);
      }
    }
  }
}