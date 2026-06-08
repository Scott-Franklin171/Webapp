const themeToggle = document.querySelector('.theme-toggle');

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

const questionSets = {
        'Music': [
                { q: 'What is weezer\'s best hit?', choices: ['Say It Ain\'t So','Island in the Sun','Buddy Holly'], a: 2 },
                { q: 'Who is known for the 2008 hit "Poker Face"?', choices: ['Katy Perry','Lady Gaga','Rihanna'], a: 1 },
                { q: 'Which artist became the first musician to reach 100 million monthly listeners on Spotify?', choices: ['Drake','The Weeknd','Ed Sheeran'], a: 1 },
                { q: 'What genre is Linkin Park?', choices: ['Rock','Pop','Hip Hop'], a: 0 },
                { q: 'What is Foo Fighters most popular song?', choices: ['Everlong','The Pretender','Best of You'], a: 0 },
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

                q.choices.forEach((choice, idx) => {
                        const btn = document.createElement('button');
                        btn.textContent = choice;
                        btn.className = 'choice-button';
                        btn.addEventListener('click', () => {
                                if (idx === q.a) score += 1;
                                currentIndex += 1;
                                if (currentIndex >= questions.length) {
                                        localStorage.setItem('quizScore', String(score));
                                        localStorage.setItem('totalQuestions', String(questions.length));
                                        window.location.href = 'results.html';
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
        const genre = localStorage.getItem('selectedGenre') || 'Music';
        const resultText = document.getElementById('resultText');
        if (resultText) {
                resultText.textContent = `Genre: ${genre} — Score: ${score || 0}/${total || 0}`;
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