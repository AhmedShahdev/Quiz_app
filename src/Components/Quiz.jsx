import React, { useRef, useState } from 'react'
import { quizData } from '../data/data'

function Quiz() {

    let [index, setindex] = useState(0);
    let [question, setquestions] = useState(quizData[index]);
    let [lock, setlock] = useState(false);
    let [result, setresult] = useState(false);
    let [score, setscore] = useState(0)

    let Option1 = useRef(null);
    let Option2 = useRef(null);
    let Option3 = useRef(null);
    let Option4 = useRef(null);

    let option_array = [Option1, Option2, Option3, Option4];

    // method for checking the questions
    const checkAns = (e, ans) => {
        if (lock === false) {
            if (question.answer === ans) {
                e.target.classList.add("bg-green-200");
                e.target.classList.remove("hover:bg-indigo-100");
                setlock(true);
                setscore(prev => prev + 1)
            } else {
                e.target.classList.add("bg-red-200")
                e.target.classList.remove("hover:bg-indigo-100");
                setlock(true);
                option_array[question.answer - 1].current.classList.add("bg-green-200");
            }
        }
    };

    // method for the next question after click the previous one
    const next = () => {
        if (lock) {
            if (index === quizData.length - 1) {
                setresult(true);
                return;
            }
            setindex(prevIndex => prevIndex + 1);
            setquestions(quizData[index + 1]);
            setlock(false);
            option_array.map((option) => {
                if (option.current) {
                    option.current.classList.remove("bg-red-200", "bg-green-200");
                    option.current.classList.add("hover:bg-indigo-100");
                }
            });
        }
    };

    // method for reset the quiz after the completion
    const reset = () => {
        setindex(0);
        setquestions(quizData[0]);
        setscore(0);
        setlock(false);
        setresult(false);
        option_array.forEach((option) => {
            if (option.current) {
                option.current.classList.remove("bg-red-200", "bg-green-200");
                option.current.classList.add("hover:bg-indigo-100");
            }
        });
    }

    return (
        <div className="bg-white p-8 rounded-2xl shadow-2xl max-w-md w-full">
            <h1 className="text-4xl font-semibold text-left mb-6">Quiz App</h1>
            <hr className="border-gray-700 mb-6" />

            {result ? (
        <>
          <h2 className="text-2xl font-medium mb-4">You scored {score} out of {quizData.length} questions</h2>
          <button onClick={reset} className="w-full bg-[#19006C] text-white py-3 rounded-xl font-semibold shadow-lg hover:bg-indigo-500 transition duration-300 ease-in-out transform hover:scale-105 mt-4">
            Reset Quiz
          </button>
        </>
      ) : (
                <>
                    <h2 className="text-xl font-medium mb-4"> {index + 1}. {question.question}</h2>
                    <ul className="list-none space-y-3">

                        <li ref={Option1} onClick={(e) => { checkAns(e, 1) }} className="border border-black p-4 rounded-xl cursor-pointer hover:bg-indigo-100 transition duration-300 ease-in-out font-light text-left shadow-md">
                            {question.option1}
                        </li>

                        <li ref={Option2} onClick={(e) => { checkAns(e, 2) }} className="border border-black p-4 rounded-xl cursor-pointer hover:bg-indigo-100 transition duration-300 ease-in-out font-light text-left shadow-md">
                            {question.option2}
                        </li>

                        <li ref={Option3} onClick={(e) => { checkAns(e, 3) }} className="border border-black p-4 rounded-xl cursor-pointer hover:bg-indigo-100 transition duration-300 ease-in-out font-light text-left shadow-md">
                            {question.option3}
                        </li>

                        <li ref={Option4} onClick={(e) => { checkAns(e, 4) }} className="border border-black p-4 rounded-xl cursor-pointer hover:bg-indigo-100  transition duration-300 ease-in-out font-light text-left shadow-md">
                            {question.option4}
                        </li>
                    </ul>

                    <div className="flex flex-col items-center justify-center mt-6 gap-2">
                        <button onClick={next} className="w-3xs bg-[#19006C] text-white py-3 rounded-xl font-semibold shadow-lg hover:bg-indigo-500 transition duration-300 ease-in-out transform hover:scale-105">
                            Next
                        </button>
                        <div className="text-sm text-gray-400">{index + 1} of {quizData.length} questions</div>
                    </div>
                </>
            )}
        </div>
    );
}

export default Quiz
