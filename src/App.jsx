import {languages} from "./Languages.js";
import { useState} from "react";
import clsx from "clsx";
import {getFarewellText, getRandomWord} from "./utils.js";
import Confetti from 'react-confetti'
import { useWindowSize } from 'react-use'

export default function AssemblyEndGame() {
    const [currentWord, setCurrentWord] = useState(()=>getRandomWord());
    const letters = [...currentWord]
    const alphabet = "abcdefghijklmnopqrstuvwxyz"
    const alphabetArray = [...alphabet]
    const [usersGuess, setUsersGuess] = useState([])
    const numGuessesLeft = languages.length - 1
    console.log(currentWord)
    const { width, height } = useWindowSize()

    const wrongGuessCount = usersGuess.filter(letter => !letters.includes(letter)).length;
    console.log(wrongGuessCount)
    const isGameWon = letters.every(letter => usersGuess.includes(letter))
    const isGameLost = wrongGuessCount >= numGuessesLeft
    const isGameOver = isGameWon || isGameLost
    const lastGuessedLetter = usersGuess[usersGuess.length - 1]
    const isLastGuessIncorrect = lastGuessedLetter && !currentWord.includes(lastGuessedLetter)

    function getUsersGuess(letter) {
        setUsersGuess((prevUsersGuess) => (
            prevUsersGuess.includes(letter)? prevUsersGuess : [...prevUsersGuess, letter]
        ))
    }
    function startNewGame() {
        setCurrentWord(getRandomWord())
        setUsersGuess([])
    }
    function renderGameStatus() {
        if (!isGameOver && isLastGuessIncorrect) {
            return <p className="farewellMessage">{getFarewellText(languages[wrongGuessCount-1].name)}</p>
        }

        if (isGameWon) {
            return (
                <>
                    <h2>You win!</h2>
                    <p>Well done! 🎉</p>
                </>
            )
        }
        if(isGameLost)  {
            return (
                <>
                    <h2>Game over!</h2>
                    <p>You lose! Better start learning Assembly 😭</p>
                </>
            )
        }
        return null
    }



    return (
        <main>
            {
                isGameWon &&
                <Confetti
                    width={width}
                    height={height}
                    recycle={false}
                    numberOfPieces={1000}
                />
            }
            <header>
                <h1>Assembly: Endgame</h1>
                <p>Guess the word in under 8 attempts to keep the programming world safe from Assembly!</p>
            </header>

            <section aria-live="polite" role="status" className={isGameWon ? "notice won" : (isGameLost ? "notice lost" : !isGameOver && isLastGuessIncorrect ? "notice goodbye" : "notice") }>
                {renderGameStatus()}
            </section>
            <section className="languages">
                {
                    languages.map((language,i) => {
                        const styles = {
                            backgroundColor: language.backgroundColor,
                            color: language.color,
                        }
                        const isLost = i < wrongGuessCount

                        return (
                            <span style={styles} key={language.name} className={isLost ? "languageChip lost" : "languageChip"}>{language.name}</span>
                        )
                    })
                }
            </section>
            <section className="word">
                {
                    letters.map((letter,i) => {
                        const shouldRevealLetter = isGameLost || usersGuess.includes(letter)

                        return (
                            <span key={i} className={isGameLost && !usersGuess.includes(letter) ?"LetterBox missed-letter" : "LetterBox"}>{shouldRevealLetter? letter.toUpperCase() : ""}</span>
                        )
                    })
                }
            </section>
            <section className="sr-only" aria-live="polite" role="status">
                <p>
                    {currentWord.includes(lastGuessedLetter) ?
                        `Correct! The letter ${lastGuessedLetter} is in the word.` :
                        `Sorry, the letter ${lastGuessedLetter} is not in the word.`
                    }
                    You have {numGuessesLeft} attempts left.
                </p>

                <p>Current word: {currentWord.split("").map(letter =>
                    usersGuess.includes(letter) ? letter + "." : "blank.")
                    .join(" ")}</p>

            </section>
            <section className="keyboard">
                {
                    alphabetArray.map((letter) => {

                        const isGuessed = usersGuess.includes(letter)
                        const isCorrect = isGuessed && currentWord.includes(letter)
                        const isWrong = isGuessed && !currentWord.includes(letter)
                        const className = clsx({
                            correct: isCorrect,
                            wrong: isWrong
                        })
                        return (
                            <button onClick={()=>(getUsersGuess(letter))} key={letter} className={clsx(
                                "KeyboardKey",{
                                    rightGuess: isCorrect,
                                    wrongGuess: isWrong

                                }
                            )} disabled={isGameOver}
                                    aria-disabled={usersGuess.includes(letter)}
                                    aria-label={`Letter ${letter}`}>
                                    {letter.toUpperCase()}
                            </button>
                        )
                })
                }
            </section>
            {isGameOver && <button onClick={startNewGame} className="new-game" >New Game</button>}
        </main>
    )
}