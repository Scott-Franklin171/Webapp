const themeToggle = document.querySelector('.theme-toggle');
const difficultySelect = document.querySelector('.difficulty-select');
const difficultySettings = {
        easy: { minVisiblePieces: 4, totalPieces: 4, gridSize: 2, baseTime: 45 },
        medium: { minVisiblePieces: 5, totalPieces: 9, gridSize: 3, baseTime: 35 },
        hard: { minVisiblePieces: 6, totalPieces: 16, gridSize: 4, baseTime: 25 }
};

function loadTheme() {
        let savedTheme = localStorage.getItem('theme');
        if (savedTheme !== 'light' && savedTheme !== 'dark') {
                savedTheme = 'dark';
                localStorage.setItem('theme', savedTheme);
        }

        if (savedTheme === 'light') {
                document.body.classList.add('light-mode');
        } else {
                document.body.classList.remove('light-mode');
        }
}

loadTheme();

const genreButtons = document.querySelectorAll('.genre-button');

function setupGenreSelection() {
        if (!genreButtons.length) return;

        genreButtons.forEach(button => {
                button.addEventListener('click', () => {
                        const genre = button.dataset.genre;
                        if (!genre) return;

                        localStorage.setItem('selectedGenre', genre);
                        window.location.href = 'questions.html';
                });
        });
}

setupGenreSelection();
setupDifficultySelection();

function setupDifficultySelection() {
        if (!difficultySelect) return;
        const savedDifficulty = localStorage.getItem('puzzleDifficulty') || 'medium';
        difficultySelect.value = savedDifficulty;
        difficultySelect.addEventListener('change', () => {
                localStorage.setItem('puzzleDifficulty', difficultySelect.value);
        });
}

const questionSets = {
        'Music': [
                { q: 'What is weezer\'s best hit?', choices: ['Say It Ain\'t So','Island in the Sun','Buddy Holly'], a: 2 },
                { q: 'What is Foo Fighters most popular song?', choices: ['Everlong','The Pretender','Best of You'], a: 0 },
                { q: 'Who is known for the 2008 hit "Poker Face"?', choices: ['Katy Perry','Lady Gaga','Rihanna'], a: 1 },
                { q: 'What genre is Linkin Park?', choices: ['Rock','Pop','Hip Hop'], a: 0 },
                { q: 'Which artist became the first musician to reach 100 million monthly listeners on Spotify?', choices: ['Drake','The Weeknd','Ed Sheeran'], a: 1 },
                { q: 'What is Metallica famous for?', choices: ['Heavy Metal','Pop','Jazz'], a: 0 }
        ],
        'Movies and TV': [
                { q: 'In Dune: Part Two, what massive creature does Paul Atreides ride during the final battle against the Harkonnens?', choices: ['A giant sandworm','A flying ornithopter','A mechanical harvester'], a: 0 },
                { q: 'In the moveie Alien: Romulus what is the alien a hybrid of?', choices: ['Xenomorph & Predator','Xenomorph & Dog','Xenomorph & Human'], a: 2 },
                { q: 'In The Boys, what does Butcher do with Temp-V to take on Homelander and other supes?', choices: ['Becomes best friends with them','Gains temporary superpowers but risks exploding from the inside','Gives up and retires'], a: 1 },
                { q: 'In the Fallout TV series, what does the Ghoul do to survive in the wasteland for over 200 years?', choices: ['Lives in a vault','Sleeps in a coffin','Joins the Brotherhood of Steel'], a: 1 },
                { q: 'In the Last of Us TV series, what is special about Ellie?', choices: ['She is immune to the infection','She can communicate with infected','She has super strength'], a: 0 },
                { q: 'In the movie Oppenheimer, what is the main focus of the story?', choices: ['The development of the atomic bomb','The life of J. Robert Oppenheimer','The impact of World War II'], a: 0 }

        ],
        'Famous places': [
                { q: 'Which city has the Eiffel Tower?', choices: ['London','Paris','Rome'], a: 1 },
                { q: 'Machu Picchu is in which country?', choices: ['Peru','Chile','Brazil'], a: 0 },
                { q: 'The Great Wall is in which country?', choices: ['India','China','Japan'], a: 1 },
                { q: 'The Colosseum is located in which city?', choices: ['Athens','Rome','Istanbul'], a: 1 },
                { q: 'Which city is known as the "City of Canals"?', choices: ['Venice','Amsterdam','Bruges'], a: 0 },
                { q: 'Which country has the structure made of stones called Stonehenge?', choices: ['Scotland','Ireland','England'], a: 2 }
        ],
        'Video Games': [
                { q: 'Which company makes Mario?', choices: ['Sony','Nintendo','Microsoft'], a: 1 },
                { q: 'Which game is a battle royale?', choices: ['FIFA','Fortnite','Civilization'], a: 1 },
                { q: 'Which console is made by Microsoft?', choices: ['PlayStation','Xbox','Switch'], a: 1 },
                { q: 'In which game do you build with blocks?', choices: ['Minecraft','Call of Duty','The Sims'], a: 0 },
                { q: 'Why does Leon Kennedy arrive late to work in Resident Evil 2?', choices: ['Hangover','He overslept','He was on a date'], a: 0 },
                { q: 'Which game is famous for a gamemode called "Zombies"?', choices: ['Call of Duty','Halo','Gears of War'], a: 0 }
        ]
};

        const imageSources = {
                'Music': [
                        'music1.png',
                        'music2.png'
                ],
                'Movies and TV': [
                        'movie1.png',
                        'series1.png'
                ],
                'Famous places': [
                        'places1.png',
                        'places2.png'
                ],
                'Video Games': [
                        'games1.png',
                        'games2.png'
                ]
        };

        function shuffle(array) {
                for (let i = array.length - 1; i > 0; i -= 1) {
                        const j = Math.floor(Math.random() * (i + 1));
                        [array[i], array[j]] = [array[j], array[i]];
                }
                return array;
        }

function initQuestionsPage() {
        const quizContainer = document.getElementById('quiz');
        if (!quizContainer) return;

        const selectedGenre = localStorage.getItem('selectedGenre') || 'Music';
        const questions = questionSets[selectedGenre] || questionSets['Music'];

        let currentIndex = 0;
        let score = 0;

        function renderQuestion() {
                const q = questions[currentIndex];
                quizContainer.innerHTML = '';

                const title = document.createElement('h2');
                title.textContent = `Genre: ${selectedGenre}`;
                quizContainer.appendChild(title);

                const questionEl = document.createElement('p');
                questionEl.textContent = q.q;
                quizContainer.appendChild(questionEl);

                const choicesDiv = document.createElement('div');
                choicesDiv.className = 'choices';

                const shuffledChoices = shuffle(q.choices.map((choice, idx) => ({ choice, isCorrect: idx === q.a })));

                shuffledChoices.forEach((item) => {
                        const btn = document.createElement('button');
                        btn.textContent = item.choice;
                        btn.className = 'choice-button';
                        btn.addEventListener('click', () => {
                                if (item.isCorrect) score += 1;
                                currentIndex += 1;
                                if (currentIndex >= questions.length) {
                                        localStorage.setItem('quizScore', String(score));
                                        localStorage.setItem('totalQuestions', String(questions.length));
                                        window.location.href = 'image.html';
                                } else {
                                        renderQuestion();
                                }
                        });
                        choicesDiv.appendChild(btn);
                });

                quizContainer.appendChild(choicesDiv);
        }

        renderQuestion();
}

initQuestionsPage();

function initImagePage() {
        const puzzleBoard = document.getElementById('puzzleBoard');
        if (!puzzleBoard) return;

        const selectedGenre = localStorage.getItem('selectedGenre') || 'Music';
        const imageSrcArray = imageSources[selectedGenre] || imageSources['Music'];
        const imageSrc = imageSrcArray[Math.floor(Math.random() * imageSrcArray.length)];
        const puzzleTitle = document.getElementById('puzzleTitle');
        const puzzleMessage = document.getElementById('puzzleMessage');
        const submitButton = document.getElementById('submitButton');
        const timerValue = document.getElementById('timerValue');
        const scoreValue = document.getElementById('scoreValue');
        const totalValue = document.getElementById('totalValue');

        const quizScore = parseInt(localStorage.getItem('quizScore')) || 0;
        const totalQuestions = parseInt(localStorage.getItem('totalQuestions')) || 1;
        const difficulty = localStorage.getItem('puzzleDifficulty') || 'medium';
        const diffSettings = difficultySettings[difficulty] || difficultySettings.medium;
        const totalPieces = diffSettings.totalPieces;
        const gridSize = diffSettings.gridSize;
        const visiblePieces = Math.max(1, Math.round((quizScore / totalQuestions) * totalPieces));
        let timeRemaining = diffSettings.baseTime;

        if (totalValue) {
                totalValue.textContent = `${visiblePieces}/${totalPieces}`;
        }

        if (puzzleBoard) {
                puzzleBoard.style.gridTemplateColumns = `repeat(${gridSize}, minmax(0, 1fr))`;
        }

        if (puzzleTitle) {
                puzzleTitle.textContent = `Rebuild the image: ${selectedGenre}`;
        }

        const correctOrder = Array.from({ length: totalPieces }, (_, i) => i);
        let currentOrder = shuffle(correctOrder.slice());
        let selectedPieceIndex = null;

        let timerInterval = null;

        function formatTime(seconds) {
                const mins = Math.floor(seconds / 60);
                const secs = seconds % 60;
                return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
        }

        function calculateScore() {
                let correct = 0;
                for (let i = 0; i < visiblePieces; i++) {
                        if (currentOrder[i] === correctOrder[i]) {
                                correct += 1;
                        }
                }
                return correct;
        }

        function updateScore() {
                const score = calculateScore();
                if (scoreValue) {
                        scoreValue.textContent = score;
                }
        }

        function startTimer() {
                if (timerInterval) clearInterval(timerInterval);
                timerInterval = setInterval(() => {
                        timeRemaining -= 1;
                        if (timerValue) {
                                timerValue.textContent = formatTime(timeRemaining);
                        }
                        if (timeRemaining <= 0) {
                                clearInterval(timerInterval);
                                handleSubmit();
                        }
                }, 1000);
        }

        function buildPiece(index) {
                const row = Math.floor(index / gridSize);
                const col = index % gridSize;
                const piece = document.createElement('div');
                piece.className = 'puzzle-piece';

                if (index < visiblePieces) {
                        piece.style.backgroundImage = `url(${imageSrc})`;
                        const denom = gridSize - 1 || 1;
                        piece.style.backgroundSize = `${gridSize * 100}% ${gridSize * 100}%`;
                        piece.style.backgroundPosition = `${col * (100 / denom)}% ${row * (100 / denom)}%`;
                } else {
                        piece.classList.add('hidden-piece');
                }
                
                piece.dataset.pieceIndex = index;
                piece.tabIndex = 0;
                return piece;
        }

        function renderBoard() {
                puzzleBoard.innerHTML = '';
                currentOrder.forEach(pieceIndex => {
                        const piece = buildPiece(pieceIndex);
                        if (pieceIndex === selectedPieceIndex) {
                                piece.classList.add('selected');
                        }
                        piece.addEventListener('click', () => {
                                if (selectedPieceIndex === null) {
                                        selectedPieceIndex = pieceIndex;
                                        renderBoard();
                                        return;
                                }

                                if (selectedPieceIndex === pieceIndex) {
                                        selectedPieceIndex = null;
                                        renderBoard();
                                        return;
                                }

                                const firstIndex = currentOrder.indexOf(selectedPieceIndex);
                                const secondIndex = currentOrder.indexOf(pieceIndex);
                                [currentOrder[firstIndex], currentOrder[secondIndex]] = [currentOrder[secondIndex], currentOrder[firstIndex]];
                                selectedPieceIndex = null;
                                renderBoard();
                                updateScore();
                        });
                        puzzleBoard.appendChild(piece);
                });
        }

        function handleSubmit() {
                if (timerInterval) clearInterval(timerInterval);
                const puzzleScore = calculateScore();
                localStorage.setItem('puzzleScore', String(puzzleScore));
                window.location.href = 'results.html';
        }


        if (submitButton) {
                submitButton.textContent = 'Submit Answer';
                submitButton.addEventListener('click', handleSubmit);
        }

        renderBoard();
        updateScore();
        startTimer();
}

initImagePage();

if (themeToggle) {
        themeToggle.addEventListener('click', () => {
                document.body.classList.toggle('light-mode');
                if (document.body.classList.contains('light-mode')) {
                        localStorage.setItem('theme', 'light');
                } else {
                        localStorage.setItem('theme', 'dark');
                }
        });
}



        const score = localStorage.getItem('quizScore');
        const total = localStorage.getItem('totalQuestions');
        const puzzleScore = localStorage.getItem('puzzleScore');
        const puzzleTotal = localStorage.getItem('quizScore') || 6;
        const genre = localStorage.getItem('selectedGenre') || 'Music';
        const resultText = document.getElementById('resultText');
        const quizScoreNum = parseInt(score) || 0;
        const puzzleScoreNum = parseInt(puzzleScore) || 0;
        const finalScore = quizScoreNum * puzzleScoreNum;
        
        if (resultText) {
                resultText.textContent = `Genre: ${genre}\n\nQuiz Score: ${quizScoreNum}/${total || 0}\nPuzzle Score: ${puzzleScoreNum}/${puzzleTotal || 0}\n\nFinal Score: ${finalScore}\n(${quizScoreNum} × ${puzzleScoreNum})`;
        }

        const retry = document.getElementById('retry');
        if (retry) {
        retry.addEventListener('click', () => {
            window.location.href = 'genre.html';
        });
        }
        
if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('sw.js');
}