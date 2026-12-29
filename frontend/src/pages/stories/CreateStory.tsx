import {
    FieldSet,
    // FieldLegend,
    // FieldDescription,
    FieldGroup,
    Field,
    FieldLabel,
    FieldError,
    FieldSeparator
} from "@/components/ui/field";
import { 
    Card, 
    // CardHeader,
    CardTitle,
    CardDescription,
} from "@/components/ui/card";
import {
    Dialog,
    DialogTrigger,
    DialogHeader,
    DialogTitle,
    DialogDescription,
    DialogFooter,
    DialogContent,
    DialogClose,
} from "@/components/ui/dialog";
import { Edit } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";


export default function CreateStory({title, description}) {
    const [dialogOpen, setDialogOpen] = useState(false)

    const [meta, setMeta] = useState({title, description})
    const [metaFields, setMetaFields] = useState({
        title: {
            value: "",
            error: "",
        },
        description: {
            value: "",
            error: "",
        }
    })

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

    function handleFieldChange(key: FieldName) {
        return (event: React.ChangeEvent<HTMLTextAreaElement>) => {
            const value = event.target.value
            setFields(prev => ({
                ...prev,
                [key]: { ...prev[key], value }
            }))
        }
    }

    type MetaFieldName = "title" | "description"

    function handleMetaFieldChange(key: MetaFieldName) {
        return (event: React.ChangeEvent<HTMLInputElement>) => {
            const value = event.target.value
            setMetaFields(prev => ({
                ...prev,
                [key]: { ...prev[key], value }
            }))
        }
    }

    function handleFieldSubmit(event: React.SubmitEvent<HTMLFormElement>) {
        event.preventDefault()

        Object.keys(fields).forEach(k => {
            setFields(prev => ({
                ...prev,
                [k]: { ...prev[k], error: "Error: form submission needs to be sent over" }
            }))
        })

        // validate inputs
    }

    function handleMetaFieldSubmit(event: React.SubmitEvent<HTMLFormElement>) {
        event.preventDefault()

        // Object.keys(metaFields).forEach(k => {
        //     setMetaFields(prev => ({
        //         ...prev,
        //         [k]: { ...prev[k], error: "Error: form submission needs to be sent over" }
        //     }))
        // })

        // validate inputs

        // send metafield updates to backend

        setMeta({
            title: metaFields.title.value,
            description: metaFields.description.value
        })

        setDialogOpen(false)
    }

    function handleDialogOpenChange(open: boolean) {
        if (open) {
            setMetaFields({
                title: {
                    value: meta.title,
                    error: "",
                },
                description: {
                    value: meta.description,
                    error: "",
                }
            })
        }
        setDialogOpen(open)
    }

    return <div className="flex flex-col gap-8 py-10 px-20">
        <Card className="px-4 flex-row">
            <Badge className="bg-gray-500 text-gray-200 py-2 self-center">
                Incomplete
            </Badge>
            <div className="flex-1">
                <div className="flex-1 flex gap-4 justify-center items-center">
                    <div className="max-w-1/2 flex flex-col text-center items-center">
                        <CardTitle id="story-title">{meta.title}</CardTitle>
                        <CardDescription id="story-description">{meta.description}</CardDescription>
                    </div>
                    <Dialog open={dialogOpen} onOpenChange={handleDialogOpenChange}>
                            <DialogTrigger render={<Button variant="ghost"><Edit /></Button>} />
                            <DialogContent>
                                <form className="grid gap-4" onSubmit={handleMetaFieldSubmit}>
                                <DialogHeader>
                                    <DialogTitle>
                                        Edit story metadata
                                    </DialogTitle>
                                    <DialogDescription>
                                        Change your title or description here.
                                    </DialogDescription>
                                </DialogHeader>
                                <FieldGroup>
                                    <Field data-invalid={metaFields.title.error != ""}>
                                        <FieldLabel htmlFor="title">Title</FieldLabel>
                                        <Input
                                            id="title"
                                            name="title"
                                            required
                                            value={metaFields.title.value}
                                            onChange={handleMetaFieldChange("title")}
                                        />
                                    </Field>
                                    <Field data-invalid={metaFields.description.error != ""}>
                                        <FieldLabel htmlFor="description">Description</FieldLabel>
                                        <Input
                                            id="description"
                                            name="description"
                                            required
                                            value={metaFields.description.value}
                                            onChange={handleMetaFieldChange("description")}
                                        />
                                    </Field>
                                </FieldGroup>
                                <DialogFooter>
                                    <DialogClose render={
                                        <Button variant="outline">Cancel</Button>
                                    } />
                                    <Button variant="success" type="submit">Save Changes</Button>
                                </DialogFooter>
                                </form>
                        </DialogContent>
                    </Dialog>
                </div>
            </div>
            <div className="flex gap-2 items-center">
                <Button variant="destructive">Delete</Button>
                <Button variant="success">
                    Save
                </Button>
            </div>
        </Card>
        <form id="create-story" onSubmit={handleFieldSubmit}>
            <FieldSet className="flex flex-col">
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
                                onChange={handleFieldChange("story")}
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
                                onChange={handleFieldChange("task")}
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
                                onChange={handleFieldChange("action")}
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
                                onChange={handleFieldChange("result")}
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