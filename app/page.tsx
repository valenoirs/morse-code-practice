"use client"

import { useState } from "react"
import morse from "../constant/morse.json"
import Morse from "./components/Morse"
import { Button } from "@/components/ui/button"

export default function Page() {
    const [isAnswerShown, setIsAnswerShown] = useState(false)

    const handleShownButton = () => {
        setIsAnswerShown(!isAnswerShown)
    }

    return (
        <div className="flex min-h-svh p-6">
            <div className="flex max-w-md min-w-0 flex-col gap-4 text-sm leading-loose">
                    <Button
                        variant={isAnswerShown ? "secondary" : "default"}
                        onClick={handleShownButton}
                    >
                        {isAnswerShown ? "Hide Answer" : "Show Answer"}
                    </Button>
                    {morse.map((mo) => (
                        <Morse key={mo.alphabet} alphabet={mo.alphabet} code={mo.code} isAnswerShown={isAnswerShown}/>
                    ))}

                {/* <div>
                     <h1 className="font-medium">Project ready!</h1>
                    <p>You may now add components and start building.</p>
                    <p>We&apos;ve already added the button component for you.</p>
                    <Button className="mt-2">Button</Button>

                </div>
                <div className="font-mono text-xs text-muted-foreground">
                    (Press <kbd>d</kbd> to toggle dark mode)
                </div> */}
            </div>
        </div>
    )
}
