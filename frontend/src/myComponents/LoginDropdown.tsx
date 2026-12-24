import {
    Popover,
    PopoverContent,
    PopoverTrigger
} from "@/components/ui/popover"
import { 
    FieldSet,
    FieldGroup,
    Field,
    FieldLabel,
    FieldError,
} from "@/components/ui/field"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useState } from "react"
import { useAuth } from "@/context/AuthContext"
import { useNavigate } from "react-router"

export default function LoginDropdown() {

    const { login } = useAuth()
    const navigate = useNavigate()

    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [error, setError] = useState("")

    async function handleSubmit(event) {
        event.preventDefault()

        if (email.trim() === "" || password === "") {
            let missing: String[] = []
            if (email.trim() === "") {missing.push("'Email'")}
            if (password === "") {missing.push("'Password'")}

            setError(`Missing fields: ${missing.join(", ")}`)
            return
        }

        const {success, message} = await login(email, password)
        
        if (!success) {
            setError(message)
            return
        }

        setError("")
        setEmail("")
        setPassword("")

        navigate("/dashboard")
    }

    return (
        <Popover>
            <PopoverTrigger render={<Button variant="link">Log In</Button>} />
            <PopoverContent className="w-xs py-6 px-6">
            <form id="login" onSubmit={handleSubmit}>
                    <FieldSet className="w-full max-w-xs">
                    
                    <FieldGroup className="gap-6">
                        <Field className="gap-2">
                            <FieldLabel htmlFor="email">Email</FieldLabel>
                            <Input
                                id="email"
                                name="email"
                                type="email"
                                placeholder="name@example.com"
                                value={email}
                                onChange={event => setEmail(event.target.value)}
                            />
                        </Field>
                        <Field className="grid gap-2">
                            <FieldLabel htmlFor="password">Password</FieldLabel>
                            <Input
                                id="password"
                                name="password"
                                type="password"
                                value={password}
                                onChange={event => setPassword(event.target.value)}
                            />
                        </Field>
                        <Field>
                            <FieldError className="mb-2">{error}</FieldError>
                            <Button type="submit" form="login" className="w-full">
                                Log In
                            </Button>
                        </Field>
                    </FieldGroup>
                    </FieldSet>
                </form>
            </PopoverContent>
        </Popover>
    )
}