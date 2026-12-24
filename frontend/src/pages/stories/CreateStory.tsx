import { 
    FieldSet,
    FieldLegend,
    FieldDescription,
    FieldGroup,
    Field,
    FieldLabel,
    FieldError,
    FieldSeparator
} from "@/components/ui/field";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useState } from "react";


export default function CreateStory() {
    const [fields, setFields] = useState({
        story: {
            value: "",
            error: "",
        },
        task: {
            value: "",
            error: "",
        },
        action: {
            value: "",
            error: "",
        },
        result: {
            value: "",
            error: "",
        },
    })

    type FieldName = "story" | "task" | "action" | "result"

    function handleChange(name: FieldName) {
        return (event: React.ChangeEvent<HTMLTextAreaElement>) => {
            const value = event.target.value
            setFields(prev => ({
                ...prev,
                [name]: {...prev[name], value}
            }))
        }
    }

    function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
        event.preventDefault()

        Object.keys(fields).forEach(k => {
            setFields(prev => ({
                ...prev,
                [k]: {...prev[k], error: "Error: form submission needs to be sent over"}
            }))
        })
    }

    return <div className="py-10 px-20">
        <form id="create-story" onSubmit={handleSubmit}>
            <FieldSet className="flex flex-col">
                <FieldLegend>Create a new story</FieldLegend>
                <FieldDescription>Only one narrative for now</FieldDescription>
                <FieldSeparator />
                <FieldGroup>
                    <Field data-invalid={fields.story.error !== ""} orientation="horizontal" className="items-start gap-8">
                        <FieldLabel 
                            htmlFor="story" 
                            className="max-w-40 shrink-0 self-center justify-end"
                        >
                            Story
                        </FieldLabel>
                        <Separator 
                            orientation="vertical"
                            className="h-auto self-stretch"
                        />
                        <div className="flex flex-col gap-1 my-2 min-w-0 flex-1">
                            <Textarea 
                                id="story"
                                name="story"
                                className="resize-y min-h-24 max-h-64"
                                minLength={10}
                                maxLength={500}
                                required
                                aria-invalid={fields.story.error != ""}
                                value={fields.story.value}
                                onChange={handleChange("story")}
                            />
                            <FieldError>{fields.story.error}</FieldError>
                        </div>
                    </Field>
                    <Field data-invalid={fields.task.error !== ""} orientation="horizontal" className="items-start gap-8">
                        <FieldLabel 
                            htmlFor="task" 
                            className="max-w-40 shrink-0 self-center justify-end"
                        >
                            Task
                        </FieldLabel>
                        <Separator 
                            orientation="vertical"
                            className="h-auto self-stretch"
                        />
                        <div className="flex flex-col gap-1 my-2 min-w-0 flex-1">
                            <Textarea 
                                id="task"
                                name="task"
                                className="resize-y min-h-24 max-h-64"
                                minLength={10}
                                maxLength={500}
                                required
                                aria-invalid={fields.task.error != ""}
                                value={fields.task.value}
                                onChange={handleChange("task")}
                            />
                            <FieldError>{fields.task.error}</FieldError>
                        </div>
                    </Field>
                    <Field data-invalid={fields.action.error !== ""} orientation="horizontal" className="items-start gap-8">
                        <FieldLabel 
                            htmlFor="action" 
                            className="max-w-40 shrink-0 self-center justify-end"
                        >
                            Action
                        </FieldLabel>
                        <Separator 
                            orientation="vertical"
                            className="h-auto self-stretch"
                        />
                        <div className="flex flex-col gap-1 my-2 min-w-0 flex-1">
                            <Textarea 
                                id="action"
                                name="action"
                                className="resize-y min-h-24 max-h-64"
                                minLength={10}
                                maxLength={500}
                                required
                                aria-invalid={fields.action.error != ""}
                                value={fields.action.value}
                                onChange={handleChange("action")}
                            />
                            <FieldError>{fields.action.error}</FieldError>
                        </div>
                    </Field>
                    <Field data-invalid={fields.result.error !== ""} orientation="horizontal" className="items-start gap-8">
                        <FieldLabel 
                            htmlFor="Result" 
                            className="max-w-40 shrink-0 self-center justify-end"
                        >
                            Result
                        </FieldLabel>
                        <Separator 
                            orientation="vertical"
                            className="h-auto self-stretch"
                        />
                        <div className="flex flex-col gap-1 my-2 min-w-0 flex-1">
                            <Textarea 
                                id="result"
                                name="result"
                                className="resize-y min-h-24 max-h-64"
                                minLength={10}
                                maxLength={500}
                                required
                                aria-invalid={fields.result.error != ""}
                                value={fields.result.value}
                                onChange={handleChange("result")}
                            />
                            <FieldError>{fields.result.error}</FieldError>
                        </div>
                    </Field>
                </FieldGroup>
            </FieldSet>
            <Field orientation="horizontal" className="justify-end mt-5">
                <Button type="submit">Generate</Button>
            </Field>
        </form>
    </div>
}