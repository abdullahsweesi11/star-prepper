import {
    Popover,
    PopoverContent,
    PopoverTrigger
} from "@/components/ui/popover"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { 
    FieldSet,
    FieldGroup,
    Field,
    FieldLabel,
    FieldError,
} from "@/components/ui/field"
import { useState } from "react"
import { useAuth } from "@/context/AuthContext"
import { useNavigate } from "react-router"

export default function RegisterDropdown() {

    const { register } = useAuth()
    const navigate = useNavigate()

    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [confirmPassword, setConfirmPassword] = useState("")
    const [error, setError] = useState("")

    async function handleSubmit(event) {
        event.preventDefault()

        if (email.trim() === "" || password === "" || confirmPassword === "") {
            let missing: String[] = []
            if (email.trim() === "") {missing.push("'Email'")}
            if (password === "") {missing.push("'Password'")}
            if (confirmPassword === "") {missing.push("'Confirm Password'")}

            setError(`Missing fields: ${missing.join(", ")}`)
            return
        }

        if (confirmPassword !== password) {
            setError("Passwords must match")
            return
        }

        const {success, message} = await register(email, password)
        
        if (!success) {
            // TODO: be more specific - why did it fail?
            setError(message)
            return
        }

        setError("")
        setEmail("")
        setPassword("")
        setConfirmPassword("")

        navigate("/dashboard")
    }

    return (
        <Popover>
            <PopoverTrigger render={<Button variant="link">Register</Button>} />
            <PopoverContent className="w-xs py-6 px-6">
                <form id="register" onSubmit={handleSubmit}>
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
                        <Field className="grid gap-2">
                            <FieldLabel htmlFor="confirm-password">Confirm Password</FieldLabel>
                            <Input
                                id="confirm-password"
                                name="confirm-password"
                                type="password"
                                value={confirmPassword}
                                onChange={event => setConfirmPassword(event.target.value)}
                            />
                        </Field>
                        <Field>
                            <FieldError className="mb-2">{error}</FieldError>
                            <Button type="submit" form="register" className="w-full">
                                Sign Up
                            </Button>
                        </Field>
                    </FieldGroup>
                    </FieldSet>
                </form>
            </PopoverContent>
        </Popover>
    )
}