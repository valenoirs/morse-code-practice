import { Input } from "@/components/ui/input"
import { useState } from "react"

interface MorseProps {
    alphabet: string
    code: string
    isAnswerShown: boolean
}

export default function Morse({ alphabet, code, isAnswerShown }: MorseProps) {
    const [userInput, setUserInput] = useState("")

    const isEmpty = userInput.length === 0
    const isMatch = userInput === code

    return (
        <div className="grid grid-cols-12">
            <div className="col-span-2 flex items-center justify-center">
                <p>{alphabet}</p>
            </div>
            <Input
                className="col-span-6 flex items-center justify-center"
                type="text"
                value={userInput}
                onChange={(e) => setUserInput(e.target.value)}
                aria-invalid={!isEmpty && !isMatch}
            />
            <div className="col-span-2 flex items-center justify-center">
                <p>{isAnswerShown ? code : ""}</p>
            </div>
            <div className="col-span-2 flex items-center justify-center">
                <p>{!isEmpty && isMatch ? "Correct" : ""}</p>
            </div>
        </div>
    )
}
